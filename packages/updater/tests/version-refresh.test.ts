import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields, renderEntry } from "../../../scripts/entry-text"
import type { Entry } from "../../../scripts/schema"
import { updateVersions, versionChange } from "../src/core/commands/versions"
import { applyChange } from "../src/core/patch"
import type { CatalogInput } from "../src/core/types"
import fixtures from "./fixtures/registry-versions.json"

const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry
const fixture = fixtures.npm
const date = fixture.retrieved_at.slice(0, 10)
const deps = { now: () => Date.parse(fixture.retrieved_at), fetch: async () => new Response(fixture.body) }

function item(fields: Partial<Entry>): CatalogInput {
  const entry = { ...base, ...fields }
  return { entry, path: entryFile(entry), key: entryKey(entry), text: renderEntry(entry) }
}

test.each(["npm/axios", undefined])("a version update stops if the registry binding changes %#", async (registry) => {
  const entry = item({ registry, latest_known_version: "1.21.0" })
  const [change] = (await updateVersions({ date, catalog: [entry] }, deps)).changes
  if (change?.op !== "set") throw new Error("Expected a version update")
  expect(change.expect?.registry).toBe(registry ?? null)
  expect(applyChange(entry.text, change).state).toBe("changed")
  const rebound = item({ ...entry.entry, registry: "npm/fixture" })
  expect(applyChange(rebound.text, change).state).toBe("stale")
})

test("a stale check records the endpoint actually read without inventing a version change", async () => {
  const prior = "https://example.org/fixture/release"
  const entry = item({ latest_known_version_source: prior, latest_known_version_checked: "2026-10-01" })
  const [change] = (await updateVersions({ date, catalog: [entry] }, deps)).changes
  if (change?.op !== "set") throw new Error("Expected a source refresh")
  expect(change.fields).toEqual({ latest_known_version_source: fixture.url, latest_known_version_checked: date })
  expect(change.changelog).toBeUndefined()
  expect(change.expect).toMatchObject({ registry: "npm/axios", latest_known_version_source: prior })
  const applied = applyChange(entry.text, change)
  if (applied.state !== "changed" || !applied.entry) throw new Error("Expected an applicable refresh")
  expect(applied.entry.latest_known_version).toBe(base.latest_known_version)
  const replay = await updateVersions({ date, catalog: [{ ...entry, entry: applied.entry, text: applied.text }] }, deps)
  expect(replay.changes).toEqual([])
})

test("a dated replay cannot backdate a newer version check", async () => {
  const entry = item({ latest_known_version: "1.21.0", latest_known_version_checked: "2026-12-11" })
  let lookups = 0
  const result = await updateVersions({ date, catalog: [entry] }, {
    ...deps, fetch: async () => { lookups++; return deps.fetch() },
  })
  expect(lookups).toBe(0)
  expect(result.sources_succeeded).toBe(0)
  expect(result.changes).toEqual([])
  expect(result.skipped).toEqual([{ key: entry.key, reason: "newer version check already recorded" }])
  expect(versionChange(entry, "1.22.0", date, "npm-registry-latest", fixture)).toBe(result.skipped[0]?.reason)
})

test("an overflowing numeric version cannot produce a correction", async () => {
  const entry = item({ latest_known_version: "1.21.0" })
  const result = await updateVersions({ date, catalog: [entry] }, {
    ...deps, fetch: async () => Response.json({ name: fixture.name, version: "9".repeat(400) + ".1.0" }),
  })
  expect(result.changes).toEqual([])
  expect(result.skipped).toEqual([{ key: entry.key, reason: "incomparable version" }])
})

test("an invalid registry coordinate keeps its error and cursor so the next page still runs", async () => {
  const first = item({ ecosystem: "crates", id: "fixture", registry: "crates/invalid/subpath" })
  const second = item({ latest_known_version: "1.21.0" })
  const run = { date, catalog: [second, first], limit: 1 }
  const page = await updateVersions(run, deps)
  expect(page.errors).toMatchObject([{ host: "local", url: first.path, status: null }])
  expect(page.sources_succeeded).toBe(0)
  expect(page.cursor).toBe(first.key)
  const next = await updateVersions({ ...run, cursor: page.cursor ?? undefined }, deps)
  expect(next.errors).toEqual([])
  expect(next.cursor).toBeNull()
  expect(next.changes.map(({ key }) => key)).toEqual([second.key])
})

test("a numeric tie cannot refresh a different prerelease or build label", async () => {
  const entries = ["1.22.0-rc.1", "1.22.0+fixture"].map((version) =>
    item({ latest_known_version: version, latest_known_version_checked: "2026-10-01" }))
  for (const entry of entries) {
    const result = await updateVersions({ date, catalog: [entry] }, deps)
    expect(result.changes).toEqual([])
    expect(result.skipped).toEqual([{ key: entry.key, reason: "incomparable version" }])
  }
})

test("an invalid coordinate is a failed source while the rest of a version sweep can succeed", async () => {
  const bad = item({ ecosystem: "crates", id: "fixture", registry: "crates/invalid/subpath" })
  const good = item({ latest_known_version: "1.21.0" })
  const result = await updateVersions({ date, catalog: [bad, good] }, deps)
  expect(result.errors).toHaveLength(1)
  expect(result.errors[0]?.message).toContain("Invalid crate name")
  expect(result.skipped).toEqual([])
  expect(result.changes.map(({ key }) => key)).toEqual([good.key])
  expect(result.sources_succeeded).toBe(1)
})
