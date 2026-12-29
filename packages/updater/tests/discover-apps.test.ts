import { expect, test } from "bun:test"
import { duplicateMatches } from "../../../scripts/duplicates"
import { entryFile, entryKey } from "../../../scripts/entry-text"
import { discoverApps } from "../src/core/commands/discover-apps"
import { encodeChanges, type AddEntryChange, type CatalogInput, type RunResult } from "../src/core/types"
import fixtures from "./fixtures/apple-charts.json"

const date = "2026-12-09"
const whatsapp = "310633997"
const first = "6753807741"
const second = "6760173601"

function entries(result: RunResult): AddEntryChange[] {
  return result.changes.filter((change) => change.op === "add-entry")
}

function replay(chart: "ios" | "mac", collision = false) {
  const fixture = fixtures[chart]
  return {
    now: () => Date.parse(fixture.retrieved_at),
    wait: async () => {},
    fetch: async (url: URL | Request | string) => {
      const request = new URL(String(url))
      if (String(request) === fixture.final_url) return Response.json(fixture.body)
      expect(request.origin + request.pathname).toBe("https://itunes.apple.com/lookup")
      expect(request.searchParams.get("country")).toBe("us")
      const ids = request.searchParams.get("id")?.split(",") ?? []
      return Response.json({ results: ids.map((id) => {
        const source = fixtures.lookups[id as keyof typeof fixtures.lookups].body
        return collision && id === second ? { ...source, bundleId: fixtures.lookups[first].body.bundleId.toUpperCase() } : source
      }) })
    },
  }
}

test("uses batched Lookup to propose sourced iOS entries and a feed snapshot", async () => {
  const input = { catalog: [], date, options: { store: "ios" as const, country: "US" } }
  const result = await discoverApps(input, replay("ios"))
  expect(result.errors).toEqual([])
  expect(result.skipped).toEqual([])
  expect(entries(result)).toHaveLength(3)
  const app = entries(result).find(({ entry }) => entry.registry === `app-store/${first}`)
  expect(app).toMatchObject({ key: "ios-apps/com.fireapps.marquis.yapexperience", entry: {
    latest_known_version: fixtures.lookups[first].body.version,
    distributions: [{ platform: "ios", store: "app-store", id: first, url: fixtures.lookups[first].body.trackViewUrl.split("?")[0] }],
    upstream_url: fixtures.lookups[first].body.trackViewUrl.split("?")[0],
    key_exchange: { status: "unknown", sources: [] },
    dependencies: [{ target: "tool/network-framework", basis: "inferred", usage: "possible", constraint: "system",
      source: "https://support.apple.com/en-us/122756" }],
  } })
  expect(app?.evidence).toHaveLength(3)
  const snapshot = result.changes.find((change) => change.op === "write-file")
  expect(snapshot?.path).toBe("lists/app-store/ios-top-free-us/2026-12-09.json")
  const rows = JSON.parse(snapshot!.content)
  expect(rows).toMatchObject({ feed_url: fixtures.ios.final_url, sha256: snapshot?.evidence[0]?.sha256 })
  expect(rows.items[0]).toMatchObject({ rank: 1, track_id: first, catalog_key: app?.key })
  expect(encodeChanges((await discoverApps(input, replay("ios"))).changes)).toBe(encodeChanges(result.changes))
})

test("reports only eligible listings still missing metadata after Apple Lookup retries", async () => {
  const input = { catalog: [], date: "2030-01-03", options: { store: "ios" as const } }
  const recorded = replay("ios")
  const lookups: string[] = []
  const result = await discoverApps(input, {
    ...recorded,
    fetch: async (url) => {
      const ids = new URL(String(url)).searchParams.get("id")
      if (ids === null) return recorded.fetch(url)
      lookups.push(ids)
      // The first listing was previously removed. Only the second recovers on retry.
      return ids === second ? recorded.fetch(url) : Response.json({ results: [] })
    },
  })
  expect(lookups).toEqual([`${first},${second},${whatsapp}`, first, second, whatsapp])
  expect(result.errors).toEqual([])
  expect(entries(result).map(({ entry }) => entry.registry)).toEqual([`app-store/${second}`])
  expect(result.skipped.filter(({ code }) => code)).toEqual([{
    key: `app-store/${whatsapp}`, code: "apple-lookup-unresolved", reason: "Lookup did not return app metadata",
  }])
})

test("suffixes a case-only bundle collision with the track ID", async () => {
  const result = await discoverApps({ catalog: [], date, options: { store: "ios" } }, replay("ios", true))
  expect(entries(result).map(({ key }) => key)).toContain(`ios-apps/com.fireapps.marquis.yapexperience-${second}`)
  expect(new Set(entries(result).map(({ key }) => key)).size).toBe(3)
})

test("links app ranks to entries recognized by alias, normalized name and bundle ID", async () => {
  const input = { catalog: [], date, options: { store: "ios" as const } }
  const [one, two, three] = entries(await discoverApps(input, replay("ios"))).map(({ entry }) => entry)
  const catalog = [
    { ...one!, id: "first-app", aliases: [entryKey(one!)], registry: undefined, name: "Existing app" },
    { ...two!, id: "second-app", registry: undefined, name: `  ${two!.name.toUpperCase()}!  ` },
    { ...three!, registry: undefined, name: "Old display name" },
  ].map((entry) => ({ entry, key: entryKey(entry), path: entryFile(entry), text: "" }))
  const result = await discoverApps({ ...input, catalog }, replay("ios"))
  expect(entries(result)).toEqual([])
  expect(result.skipped.map(({ key }) => key).sort()).toEqual(catalog.map(({ key }) => key).sort())
})

test("keeps Mac and iOS versions and chart memberships separate", async () => {
  const ios = await discoverApps({ catalog: [], date, options: { store: "ios" } }, replay("ios"))
  const catalog: CatalogInput[] = entries(ios).map(({ entry }) => ({
    entry, key: entryKey(entry), path: entryFile(entry), text: "",
  }))
  const mac = await discoverApps({ catalog, date, options: { store: "mas" } }, replay("mac"))
  expect(mac.errors).toEqual([])
  expect(entries(mac)).toHaveLength(2)
  const iosWhatsApp = entries(ios).find(({ entry }) => entry.registry === `app-store/${whatsapp}`)!
  const macWhatsApp = entries(mac).find(({ entry }) => entry.registry === `mac-app-store/${whatsapp}`)!
  const word = entries(mac).find(({ entry }) => entry.registry === "mac-app-store/462054704")!
  expect(iosWhatsApp.entry.latest_known_version).toBe(fixtures.lookups[whatsapp].body.version)
  expect(macWhatsApp.entry.latest_known_version).toBeNull()
  expect(macWhatsApp.key).toBe("desktop-apps/whatsapp")
  expect(word.key).toBe("desktop-apps/microsoft-word")
  expect(word.entry.latest_known_version).toBe(fixtures.lookups["462054704"].body.version)
  expect(duplicateMatches([iosWhatsApp, macWhatsApp])).toEqual([])
  expect(duplicateMatches([macWhatsApp, { ...macWhatsApp, entry: { ...macWhatsApp.entry, id: "whatsapp",
    ecosystem: "tool", registry: undefined } }]).length).toBeGreaterThan(0)
  const again = await discoverApps({ catalog: [...catalog, ...entries(mac).map((change) => ({ ...change, text: "" }))],
    date, options: { store: "mas" } }, replay("mac"))
  expect(entries(again)).toEqual([])
  expect(again.skipped.map(({ key }) => key)).toEqual([macWhatsApp.key, word.key])
})

test("reports missing Mac feeds without throwing or trying Lookup", async () => {
  const result = await discoverApps({ catalog: [], date, options: { store: "mas" } }, {
    wait: async () => {},
    fetch: async (url) => {
      expect(String(url)).not.toContain("/lookup")
      return new Response(null, { status: 404 })
    },
  })
  expect(result.changes).toEqual([])
  expect(result.errors.map(({ status }) => status)).toEqual([404, 404, 404])
  expect(result.sources_succeeded).toBe(0)
})

test("paces Apple chart and Lookup requests across hosts and backs off on throttling", async () => {
  const recorded = replay("ios")
  let now = recorded.now()
  const calls: { at: number; url: string }[] = []
  const result = await discoverApps({ catalog: [], date, options: { store: "ios" } }, {
    now: () => now,
    wait: async (ms) => { now += ms },
    fetch: async (url) => {
      calls.push({ at: now, url: String(url) })
      if (calls.length === 2 || calls.length === 3) return new Response(null, { status: 403 })
      return recorded.fetch(url)
    },
  })
  expect(entries(result)).toHaveLength(3)
  expect(calls.map(({ at }) => at - calls[0]!.at)).toEqual([0, 5000, 10000, 20000])
  expect(calls[1]?.url).toContain("/lookup")
})
