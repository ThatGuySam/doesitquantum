import { expect, test } from "bun:test"
import { discoverStoreApps, encodeChanges } from "../src/core"
import fixtures from "./fixtures/desktop-mobile-charts.json"

const date = "2026-12-10"
const replay = {
  now: () => Date.parse(date),
  wait: async () => {},
  fetch: async (request: string | URL | Request) => {
    const url = new URL(String(request))
    if (url.href === fixtures.play.url) return new Response(fixtures.play.body)
    if (url.href === fixtures.windows.url) return new Response(fixtures.windows.body)
    expect(url.origin + url.pathname).toBe("https://displaycatalog.mp.microsoft.com/v7.0/products")
    const ids = url.searchParams.get("bigIds")?.split(",")
    return Response.json({ Products: fixtures.catalog.body.Products.filter(({ ProductId }) => ids?.includes(ProductId)) })
  },
}

test("replays the ranked US Play chart without inventing versions", async () => {
  const input = { catalog: [], date, options: { store: "play" as const, count: 3 } }
  const result = await discoverStoreApps(input, replay)
  expect(result.errors).toEqual([])
  const entries = result.changes.filter((change) => change.op === "add-entry")
  expect(entries).toHaveLength(3)
  expect(entries.find(({ key }) => key === "android-apps/com.openai.chatgpt")?.entry).toMatchObject({
    latest_known_version: null, registry: "play/com.openai.chatgpt",
    distributions: [{ platform: "android", store: "play", id: "com.openai.chatgpt" }],
  })
  expect(encodeChanges((await discoverStoreApps(input, replay)).changes)).toBe(encodeChanges(result.changes))
})

test("joins a ranked Microsoft Store build to the reviewed desktop group and keeps catalog identity", async () => {
  const input = { catalog: [], date, options: { store: "winget" as const, count: 4 } }
  const initial = await discoverStoreApps(input, replay)
  expect(initial.errors).toEqual([])
  const spotify = initial.changes.find((change) => change.op === "add-entry" && change.key === "desktop-apps/spotify")
  const chatgpt = initial.changes.find((change) => change.op === "add-entry" && change.key === "desktop-apps/chatgpt")
  expect(chatgpt).toMatchObject({ entry: { latest_known_version: "26.1201.5006.0" } })
  if (spotify?.op !== "add-entry") throw new Error("Missing Spotify")
  const mac = spotify.entry.distributions?.find(({ platform }) => platform === "macos")
  if (!mac) throw new Error("Missing reviewed Mac distribution")
  const catalog = [{ ...spotify, text: "", entry: { ...spotify.entry, distributions: [mac], registry: `${mac.store}/${mac.id}` } }]
  const second = await discoverStoreApps({ ...input, catalog }, replay)
  expect(second.changes.find(({ key }) => key === spotify.key)).toMatchObject({ op: "set", fields: {
    distributions: [mac, { platform: "windows", store: "microsoft-store", id: "9NCBCSZSJRSB" }], registry: `${mac.store}/${mac.id}`,
  } })
  expect(second.changes.find((change) => change.op === "write-file")?.content).toContain(spotify.key)
})

const winget = { catalog: [], date, options: { store: "winget" as const, count: 4 } }
const empty = (message: string) => ({ changes: [], skipped: [], cursor: null, sources_succeeded: 0,
  errors: [{ host: "www.microsoft.com", url: fixtures.windows.url, status: null, message }] })

test("proposes nothing when the Microsoft Store chart throws a timeout on all three attempts", async () => {
  const requests: string[] = []
  const signals: boolean[] = []
  const result = await discoverStoreApps(winget, {
    now: () => Date.parse(date),
    wait: async () => {},
    fetch: async (request: string | URL | Request, init?: RequestInit) => {
      requests.push(String(request))
      signals.push(init?.signal instanceof AbortSignal)
      throw Object.assign(new Error("The operation timed out."), { name: "TimeoutError" })
    },
  })
  expect(requests).toEqual([fixtures.windows.url, fixtures.windows.url, fixtures.windows.url])
  expect(signals).toEqual([true, true, true])
  expect(result).toEqual(empty("The operation timed out."))
})

// Offline stall models. Each fetch settles only when HttpClient's own per-attempt abort signal fires, as a real
// fetch does when a server accepts the connection and then goes quiet. timeoutMs shortens that signal for the test.
// They do not reproduce whatever made the live chart time out; that cause is still unknown.
function stalled(mode: "headers" | "body") {
  const requests: string[] = []
  const aborted: boolean[] = []
  const deps = {
    now: () => Date.parse(date),
    wait: async () => {},
    timeoutMs: 25,
    fetch: (request: string | URL | Request, init?: RequestInit) => {
      requests.push(String(request))
      const signal = init?.signal
      if (!signal) return Promise.reject(new Error("Missing abort signal"))
      const settled = new Promise<never>((_, reject) => signal.addEventListener("abort", () => {
        aborted.push(signal.aborted)
        reject(signal.reason)
      }, { once: true }))
      if (mode === "headers") return settled
      // Headers arrive at once; the body never sends a byte until the signal aborts the stream.
      return Promise.resolve(new Response(new ReadableStream<Uint8Array>({
        start(controller) { settled.catch((reason: unknown) => controller.error(reason)) },
      })))
    },
  }
  return { deps, requests, aborted }
}

test.each(["headers", "body"] as const)("aborts a Microsoft Store chart stalled before its %s finish and proposes nothing", async (mode) => {
  const { deps, requests, aborted } = stalled(mode)
  const started = performance.now()
  const result = await discoverStoreApps(winget, deps)
  // Three attempts, each ended by its own abort signal rather than by the mock.
  expect(requests).toEqual([fixtures.windows.url, fixtures.windows.url, fixtures.windows.url])
  expect(aborted).toEqual([true, true, true])
  // The third deadline doubles after two timeouts (25 + 25 + 50 ms).
  expect(performance.now() - started).toBeGreaterThanOrEqual(90)
  // Check the abort wording first, then compare the whole result exactly using that same message.
  const message = result.errors[0]?.message ?? ""
  expect(message).toMatch(/timed out/i)
  expect(result).toEqual(empty(message))
})

test("recovers a Microsoft Store chart on its final attempt with only successful evidence", async () => {
  const { deps, requests, aborted } = stalled("body")
  const result = await discoverStoreApps(winget, {
    ...deps,
    fetch: (request, init) => requests.length < 2 ? deps.fetch(request, init) : replay.fetch(request),
  })
  expect(aborted).toEqual([true, true])
  expect(result.errors).toEqual([])
  expect(result.sources_succeeded).toBe(2)
  expect(encodeChanges(result.changes)).toBe(encodeChanges((await discoverStoreApps(winget, replay)).changes))
})

test("keeps a later Microsoft Store chart timeout from producing a partial snapshot", async () => {
  const input = { ...winget, options: { ...winget.options, count: 100 } }
  const requests: string[] = []
  const result = await discoverStoreApps(input, {
    ...replay,
    fetch: async (request) => {
      requests.push(String(request))
      if (String(request) === fixtures.windows.url) return replay.fetch(request)
      throw new DOMException("Chart timed out", "TimeoutError")
    },
  })
  const next = fixtures.windows.url + "?skipitems=49"
  expect(requests).toEqual([fixtures.windows.url, next, next, next])
  expect(result.changes).toEqual([])
  expect(result.errors).toMatchObject([{ url: next, message: "Chart timed out" }])
})

test("stops after one Microsoft chart page when it already contains all 50 requested apps", async () => {
  const input = { ...winget, options: { ...winget.options, count: 50 } }
  const chartRequests: string[] = []
  const result = await discoverStoreApps(input, {
    ...replay,
    fetch: async (request) => {
      const url = new URL(String(request))
      if (url.hostname === "displaycatalog.mp.microsoft.com") {
        const ids = url.searchParams.get("bigIds")!.split(",")
        return Response.json({ Products: ids.map((ProductId) => ({ ProductId })) })
      }
      chartRequests.push(url.href)
      const cards = Array.from({ length: 50 }, (_, i) => `data-bi-pid="APP${i}" data-bi-prdname="Fixture ${i}"`)
      return new Response(["Showing 1 - 50 of 1000 items", ...cards].join("\n"))
    },
  })
  expect(chartRequests).toEqual([fixtures.windows.url])
  expect(result.errors).toEqual([])
  const snapshot = result.changes.find((change) => change.op === "write-file")
  expect(JSON.parse(snapshot!.content).items).toHaveLength(50)
})

test("reports a missing DisplayCatalog product and preserves the independently ranked app without a version", async () => {
  const result = await discoverStoreApps(winget, {
    ...replay,
    fetch: async (request) => String(request) === fixtures.windows.url ? replay.fetch(request)
      : Response.json({ Products: fixtures.catalog.body.Products.slice(1) }),
  })
  expect(result.errors).toMatchObject([{ host: "displaycatalog.mp.microsoft.com", message: "Missing DisplayCatalog products: 9PLM9XGG6VKS" }])
  const app = result.changes.find((change) => change.op === "add-entry" && change.key === "desktop-apps/chatgpt")
  expect(app).toMatchObject({ entry: { latest_known_version: null, latest_known_version_source: null, latest_known_version_checked: null } })
  expect(app?.evidence.every(({ url }) => !url.startsWith("https://displaycatalog.mp.microsoft.com/"))).toBe(true)
})

test("retries a Microsoft Store chart 503 with backoff before reading the chart", async () => {
  let now = Date.parse(date)
  let refused = 0
  const waits: number[] = []
  const result = await discoverStoreApps(winget, {
    now: () => now,
    wait: async (ms: number) => { waits.push(ms); now += ms },
    fetch: async (request: string | URL | Request) => {
      if (String(request) === fixtures.windows.url && refused < 2) {
        refused++
        return new Response(null, { status: 503 })
      }
      return replay.fetch(request)
    },
  })
  expect(refused).toBe(2)
  // The first two waits are the chart's 503 backoff. Later waits belong to other requests' host gaps.
  expect(waits.slice(0, 2)).toEqual([500, 1000])
  expect(result.errors).toEqual([])
  expect(result.changes.some((change) => change.op === "write-file")).toBe(true)
})
