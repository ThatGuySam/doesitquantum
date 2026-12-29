import { expect, test } from "bun:test"
import { discoverStoreApps } from "../src/core"
import { windowsMetadata } from "../src/core/sources/winget"
import { windows } from "./fixtures/desktop-mobile-charts.json"

const date = "2026-12-10"
const input = { date, catalog: [], options: { store: "winget" as const, count: 100 } }
const start = Date.parse(date)

// The recorded chart has 49 cards. Model the historical repeat of the last card at
// position 50 and use synthetic IDs for later positions on the overlapping pages.
function page(skip: number, defect?: "gap" | "duplicate") {
  if (!skip) return new Response(windows.body)
  const end = skip === 50 && defect === "gap" ? 99 : skip + 50
  const lines = [`Showing ${skip + 1} - ${end} of 1000 items`]
  for (let n = skip + 1; n <= end; n++) {
    if (n === 50) lines.push(windows.body.split("\n").at(-1)!)
    else {
      const id = n === 61 && defect === "duplicate" ? "9PLM9XGG6VKS" : `APP${n}`
      lines.push(`data-bi-pid="${id}" data-bi-prdname="Fixture ${n}"`)
    }
  }
  return new Response(lines.join("\n"))
}

test.each(["gap", "duplicate"] as const)("rejects a cross-page %s before proposing ranks or fetching metadata", async (defect) => {
  let batches = 0
  const result = await discoverStoreApps(input, { now: () => start, wait: async () => {}, fetch: async (request) => {
    const url = new URL(String(request))
    if (url.searchParams.has("bigIds")) { batches++; return Response.json({ Products: [] }) }
    return page(Number(url.searchParams.get("skipitems")), defect)
  } })
  expect(batches).toBe(0)
  expect(result.changes).toEqual([])
  expect(result.errors).toMatchObject([{ host: "www.microsoft.com", message: expect.stringContaining("chart") }])
})

test("requires a preferred SKU identity before accepting a version", () => {
  for (const id of [undefined, "", null]) {
    const product = { ProductId: "EXAMPLE", PreferredSkuId: id,
      DisplaySkuAvailabilities: [{ Sku: { SkuId: id, Properties: { VersionString: "9.9" } } }] }
    expect(windowsMetadata(JSON.stringify({ Products: [product] }), new Set(["EXAMPLE"]))[0]?.version).toBeNull()
  }
})

test("retains ranks and recovered metadata across a failed batch and stops waiting before the shared deadline", async () => {
  let now = start
  let requests = 0
  const result = await discoverStoreApps(input, { now: () => now, wait: async (ms) => { now += ms },
    fetch: async (request) => {
      const url = new URL(String(request))
      const ids = url.searchParams.get("bigIds")?.split(",")
      if (!ids) return page(Number(url.searchParams.get("skipitems")))
      requests++
      if (requests <= 3) {
        now += 15_000
        throw new DOMException("Timed out", "TimeoutError")
      }
      if (requests === 4) return Response.json({ Products: ids.reverse().map((ProductId) => ({
        ProductId, PreferredSkuId: "A", DisplaySkuAvailabilities: [{ Sku: { SkuId: "A", Properties: { VersionString: "2.0" } } }],
      })) })
      return new Response(null, { status: 503, headers: { "Retry-After": "30" } })
    },
  })
  expect(now - start).toBeLessThan(100_000)
  expect(requests).toBe(6)
  expect(result.errors).toHaveLength(9)
  expect(result.errors.at(-1)?.message).toContain("budget")
  const snapshot = result.changes.find((change) => change.op === "write-file")!
  const items = JSON.parse(snapshot.content).items
  expect(items).toHaveLength(100)
  expect(items[49]).toMatchObject({ rank: 50, id: "APP51", source_page_position: 51 })
  expect(items[99]).toMatchObject({ rank: 100, id: "APP101", source_page_position: 101 })
  const entry = (n: number) => result.changes.find((change) => change.op === "add-entry" && change.key === items[n].catalog_key)
  expect(entry(0)).toMatchObject({ entry: { latest_known_version: null } })
  expect(entry(10)).toMatchObject({ entry: { latest_known_version: "2.0" } })
  expect(entry(99)).toMatchObject({ entry: { latest_known_version: null } })
  expect(entry(99)?.evidence.map(({ url }) => url)).toEqual([windows.url + "?skipitems=100"])
})

test("bounds a final metadata attempt by the remaining time and keeps the chart", async () => {
  let now = start
  let attempts = 0
  const result = await discoverStoreApps({ ...input, options: { ...input.options, count: 4 } }, {
    now: () => now, wait: async (ms) => { now += ms },
    fetch: async (request, init) => {
      if (String(request) === windows.url) {
        // Simulate prior time spent across the chart and retry waits.
        now += 99_975
        return page(0)
      }
      attempts++
      const signal = init!.signal!
      return new Promise<Response>((_, reject) => signal.addEventListener("abort", () => {
        now += 25
        reject(signal.reason)
      }, { once: true }))
    },
  })
  expect(attempts).toBe(1)
  expect(result.errors[0]?.message).toContain("budget")
  expect(result.changes.find((change) => change.op === "write-file")).toBeDefined()
  expect(result.changes.filter((change) => change.op === "add-entry")).toHaveLength(4)
}, 1500)
