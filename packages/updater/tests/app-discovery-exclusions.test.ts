import { expect, test } from "bun:test"
import batches from "../src/core/app-discovery-exclusions.json"
import { appExclusion, discoverApps } from "../src/core/commands/discover-apps"
import { proposeStoreApps } from "../src/core/commands/discover-store-apps"
import type { CatalogInput, RunResult } from "../src/core/types"

const date = "2026-12-29"
const retrieved = date + "T00:00:00Z"
const repo = new URL("../../../", import.meta.url)

test("every reviewed exclusion has one public store identity and a matching removal decision", async () => {
  const history = new Map<string, { type: string; method?: string; recorded_at?: string }>()
  for (const line of (await Bun.file(new URL("changelog.jsonl", repo)).text()).trim().split("\n")) {
    const row = JSON.parse(line)
    if (row.type === "added" || row.type === "removed") history.set(`${row.ecosystem}/${row.id}`, row)
  }
  const locations: Record<string, string> = {
    "mac-app-store": "lists/app-store/mas-top-free-us/", "app-store": "lists/app-store/ios-top-free-us/",
    "microsoft-store": "lists/winget/top-downloads/", play: "lists/play/top-free-us/",
  }
  const seen = new Set<string>()
  for (const { chart, store, recorded_at, method, entries } of batches) {
    expect(chart.startsWith(locations[store]!)).toBe(true)
    expect(entries.length).toBeGreaterThan(0)
    const snapshot = await Bun.file(new URL(chart, repo)).json()
    expect(Date.parse(snapshot.retrieved_at)).toBeLessThan(Date.parse(recorded_at))
    for (const entry of entries) {
      const coordinate = `${store}/${entry.id}`.toLowerCase()
      expect(seen.has(coordinate)).toBe(false)
      seen.add(coordinate)
      expect(history.get(entry.key)).toMatchObject({ type: "removed", method, recorded_at })
      const matches = snapshot.items.filter((row: { id?: string; track_id?: string }) => (row.track_id ?? row.id) === entry.id)
      expect(matches).toHaveLength(1)
      expect(matches[0].catalog_key).toBe(entry.key)
      expect(matches[0].bundle_id).toBe("bundle" in entry ? entry.bundle : undefined)
      expect(appExclusion(coordinate, recorded_at.slice(0, 10), recorded_at)).toContain(entry.key)
      expect(appExclusion(coordinate, snapshot.retrieved_at.slice(0, 10), snapshot.retrieved_at)).toBeUndefined()
    }
  }
})

function added(result: RunResult) {
  return result.changes.filter(change => change.op === "add-entry")
}

function snapshot(result: RunResult) {
  const change = result.changes.find(change => change.op === "write-file")
  if (!change) throw new Error("Missing chart")
  return JSON.parse(change.content).items[0]
}

// Synthetic responses exercise identifier changes independently of live chart rank and title.
const desktop = { id: "6753711999", bundle: "com.ai.chatbot.personalized", name: "AI Chatbot・Ask AI Anything" }
const phone = { id: "6753807741", bundle: "com.fireapps.marquis.YapExperience", name: "frenzy - friends only" }
function apple(app: typeof desktop, store: "mas" | "ios", options: {
  catalog?: CatalogInput[]; lookup?: object; omitBundle?: boolean; historical?: boolean
} = {}) {
  const day = options.historical ? "2026-12-09" : date
  return discoverApps({ catalog: options.catalog ?? [], date: day, options: { store } }, {
    now: () => Date.parse(day), wait: async () => {},
    fetch: async (input) => {
      if (new URL(String(input)).pathname === "/lookup") return Response.json({ results: [{
        trackId: Number(app.id), bundleId: app.bundle, kind: store === "ios" ? "software" : "mac-software",
        version: "1.2", sellerName: "Fixture", primaryGenreName: "Utilities", ...options.lookup,
      }] })
      return Response.json({ feed: store === "ios" ? { results: [{ id: app.id, name: app.name }] } : {
        entry: [{ id: { attributes: { "im:id": app.id, "im:bundleId": options.omitBundle ? undefined : app.bundle } },
          "im:name": { label: app.name } }],
      } })
    },
  })
}

test("a renamed Mac listing and a case-only iOS bundle change retain their separate removal decisions", async () => {
  const mac = await apple({ ...desktop, name: "A new title" }, "mas")
  expect(mac.skipped[0]?.reason).toContain("desktop-apps/ai-chatbotask-ai-anything")
  const ios = await apple({ ...phone, bundle: phone.bundle.toLowerCase() }, "ios")
  expect(ios.skipped[0]?.reason).toContain("ios-apps/com.fireapps.marquis.yapexperience")
  for (const result of [mac, ios]) {
    expect(result.errors).toEqual([])
    expect(added(result)).toEqual([])
    expect(snapshot(result)).toMatchObject({ rank: 1, catalog_key: null })
  }
  const changed = await apple({ ...phone, bundle: "com.example.other" }, "ios")
  expect(changed.skipped[0]?.reason).toContain("Bundle changed")
  expect(added(changed)).toEqual([])
})

test("a different listing may reuse the name and bundle, and an exact active distribution wins", async () => {
  const relisted = await apple({ ...desktop, id: "778890" }, "mas")
  expect(added(relisted)[0]?.entry.registry).toBe("mac-app-store/778890")
  const original = added(await apple(desktop, "mas", { historical: true }))[0]!
  const catalog = [{ ...original, text: "", entry: { ...original.entry, registry: undefined } }]
  const restored = await apple(desktop, "mas", { catalog })
  expect(restored.skipped).toEqual([{ key: original.key, reason: "already cataloged" }])
  expect(snapshot(restored).catalog_key).toBe(original.key)
  const unrelated = await apple(desktop, "mas", { catalog: [{ ...catalog[0]!, entry: {
    ...catalog[0]!.entry, distributions: undefined,
  } }] })
  expect(snapshot(unrelated).catalog_key).toBeNull()
})

test("a fresh desktop listing cannot reuse another entry’s alias as its route", async () => {
  const old = added(await apple({ ...desktop, id: "778890", name: "Current title" }, "mas"))[0]!
  const catalog = [{ ...old, entry: { ...old.entry, aliases: ["desktop-apps/former-title"] }, text: "" }]
  const fresh = await apple({ id: "778891", name: "Former Title", bundle: "com.example.new" }, "mas", { catalog })
  expect(added(fresh)[0]?.key).toBe("desktop-apps/fixture-former-title")
})

test("a Mac chart ID formerly stored under an iOS key excludes only the Mac listing", async () => {
  const app = { id: "1543803459", bundle: "app.jeurissen.g-app-launcher", name: "G App Launcher" }
  const mac = await apple(app, "mas", { lookup: { kind: "software" } })
  expect(mac.skipped[0]?.reason).toContain("ios-apps/app.jeurissen.g-app-launcher")
  expect(added(mac)).toEqual([])
  expect(added(await apple(app, "ios"))[0]?.entry.registry).toBe("app-store/1543803459")
})

test("iOS-only Lookup cannot supply a Mac version, publisher, or missing bundle", async () => {
  const lookup = { kind: "software" }
  const result = await apple(phone, "mas", { lookup })
  expect(added(result)[0]?.entry).toMatchObject({
    ecosystem: "desktop-apps", registry: `mac-app-store/${phone.id}`,
    latest_known_version: null, vendor: null, description: null,
    distributions: [{ platform: "macos", store: "mac-app-store" }],
  })
  const noBundle = await apple(phone, "mas", { lookup, omitBundle: true })
  expect(added(noBundle)).toEqual([])
  expect(noBundle.skipped[0]?.reason).toContain("lacks a bundle")
  expect(noBundle.skipped[0]?.code).toBe("apple-lookup-unresolved")
})

test("contradictory Apple identities cannot add or link the wrong listing", async () => {
  const app = { ...desktop, id: "778890" }
  const original = added(await apple(app, "mas"))[0]!
  const conflict = await apple(app, "mas", { catalog: [{ ...original, text: "" }], lookup: { bundleId: "com.example.other" } })
  expect(conflict.skipped[0]?.reason).toContain("disagrees")
  expect(conflict.skipped[0]?.code).toBeUndefined()
  expect(snapshot(conflict).catalog_key).toBeNull()
  for (const lookup of [{ trackId: "456" }, { trackId: [app.id] }, { trackViewUrl: "https://apps.apple.com/app/id456" }]) {
    const result = await apple(app, "mas", { lookup })
    expect(added(result)).toEqual([])
    expect(result.skipped[0]?.reason).toContain("did not return")
  }
})

test.each([
  ["play", "com.eet.settings.launcher", "android-apps/com.eet.settings.launcher"],
  ["winget", "9NF8H0H7WMLT", "desktop-apps/nvidia-control-panel"],
] as const)("respects %s decisions through title and case changes, including owner requests", (store, id, key) => {
  const source = { url: "https://example.org/chart", retrieved_at: retrieved }
  const replay = (listing: string, catalog: CatalogInput[] = []) => proposeStoreApps({ catalog, date }, store, {
    sources: [source], errors: [], rows: [{ id: listing, name: "Changed name", vendor: null, rank: 1,
      version: null, evidence: [source], url: "https://example.org/listing" }],
  })
  const skipped = replay(store === "play" ? id.toUpperCase() : id.toLowerCase())
  expect(skipped.skipped[0]?.reason).toContain(key)
  expect(snapshot(skipped).catalog_key).toBeNull()
  expect(added(skipped)).toEqual([])
  const fresh = added(replay(id + "2"))[0]!
  expect(fresh).toBeDefined()
  const distribution = { ...fresh.entry.distributions![0]!, id }
  const entry = { ...fresh.entry, distributions: [distribution], registry: `${distribution.store}/${id}` }
  const restored = replay(id, [{ ...fresh, entry, text: "" }])
  expect(snapshot(restored).catalog_key).toBe(fresh.key)
  expect(restored.skipped[0]?.reason).toBe("already cataloged")
})
