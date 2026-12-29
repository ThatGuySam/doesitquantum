import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields } from "../../../scripts/entry-text"
import type { DirectDependency, VersionNote } from "../../../scripts/product"
import { catalogCoverage } from "../src/core/commands/coverage"
import { checkGoHistory, goHistory } from "../src/core/commands/go-history"
import { goModuleUrl } from "../src/core/sources/go"
import type { CatalogInput } from "../src/core/types"

const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry
const product = "example.org/Lib"
const old = "go/example.org/Lib/v2"
const other = "go/example.org/Lib/v3"
const source = "https://example.org/example"
const current = "go/example.org/Lib/v4"
const edge = (target: string, constraint: string): DirectDependency =>
  ({ target, constraint, basis: "declared", usage: "runtime", source })
function note(registry = old, version = "v2.1.0", dependencies?: DirectDependency[]): VersionNote {
  return { registry, version, dependencies, source, released: null, summary: "Historical release.",
    key_exchange: base.key_exchange, signatures: base.signatures }
}
function item(versions: VersionNote[], id = product, dependencies: DirectDependency[] = []): CatalogInput {
  const entry = { ...base, id, name: id, ecosystem: "go", registry: id === product ? current : "go/" + id,
    aliases: [], versions, dependencies }
  return { key: entryKey(entry), path: entryFile(entry), entry, text: "" }
}

function fixture(registry = old, version = "v2.1.0", mod = "module " + registry.slice(3) + "\n") {
  const base = goModuleUrl(registry.slice(3))
  const latest = base + "/@latest"
  const manifest = base + "/@v/" + encodeURIComponent(version) + ".mod"
  const calls: string[] = []
  const deps = {
    wait: async () => {}, now: () => Date.parse("2026-12-29"),
    fetch: async (input: string | URL | Request) => {
      const url = String(input)
      calls.push(url)
      if (url === latest) return Response.json({ Version: version })
      if (url === manifest) return new Response(mod)
      return new Response(null, { status: 404 })
    },
  }
  return { deps, calls, latest, manifest }
}

test("coverage separates archived registries, counts consumer pins once and never uses display names", () => {
  const target = item([note(other, "v3.1.0"), note(), note(old, "v2.0.0"), note(current, "v4.1.0")])
  const first = item([], "example.org/app", [edge(old, "v2.0.0"), edge(old, "v2.0.0"),
    edge(old.toLowerCase(), "v2.2.0"), { ...edge(old, "v2.3.0"), basis: "inferred" }])
  const second = item([], "example.org/util", [edge(old, "v2.0.0"), edge(old, "v2.0.1")])
  const report = catalogCoverage([first, target, second], { date: "2026-12-29", limit: 1 }).review.go_history
  expect(report).toEqual({ total: 2, modules: [{
    registry: old, keys: [target.key], versions: ["v2.0.0", "v2.1.0"], declarations: [
      { constraint: "v2.0.0", recorded: true, consumers: 2 },
      { constraint: "v2.0.1", recorded: false, consumers: 1 },
    ],
  }] })
  expect(goHistory([target]).modules.map((row) => row.registry)).toEqual([old, other])
})

test("one proxy lookup per secondary module and a stable exclusive cursor", async () => {
  const one = fixture()
  const catalog = [item([note(other, "v3.1.0"), note(), note(old, "v2.0.0"), note(current, "v4.1.0")])]
  const before = JSON.stringify(catalog)
  const first = await checkGoHistory(catalog, one.deps, { limit: 1 })
  expect(first).toMatchObject({ errors: [], next_cursor: old,
    results: [{ registry: old, status: "recorded", latest: "v2.1.0", manifest: "not recorded" }] })
  expect(one.calls).toEqual([one.latest, one.manifest])
  expect(first.results[0]).toMatchObject({ evidence: [{ url: one.latest }, { url: one.manifest }] })
  const two = fixture(other, "v3.2.1")
  const next = await checkGoHistory(catalog, two.deps, { cursor: first.next_cursor! })
  expect(next).toMatchObject({ errors: [], next_cursor: null,
    results: [{ registry: other, status: "review", latest: "v3.2.1" }] })
  expect(next).not.toHaveProperty("changes")
  expect(two.calls).toEqual([two.latest, two.manifest])
  expect(JSON.stringify(catalog)).toBe(before)
})

test("declared manifest comparisons ignore indirect modules and retain missing data", async () => {
  const manifest = "module example.org/Lib/v2\nrequire (\nexample.org/use v1.2.3\nexample.org/extra v1.0.0 // indirect\n)\n"
  for (const constraint of ["v1.2.3", "v1.2.4"]) {
    const { deps } = fixture(old, "v2.1.0", manifest)
    const target = item([note(old, "v2.1.0", [edge("go/example.org/use", constraint)])])
    const report = await checkGoHistory([target], deps)
    const equal = constraint === "v1.2.3"
    expect(report.results[0]).toMatchObject({ requirements: 1, manifest: equal ? "matches" : "different",
      status: equal ? "recorded" : "review" })
  }
  const missing = await checkGoHistory([item([note()])], fixture(old, "v2.1.0", manifest).deps)
  expect(missing.results[0]).toMatchObject({ status: "review", manifest: "not recorded", requirements: 1 })
  const empty = await checkGoHistory([item([note(old, "v2.1.0", [])])], fixture().deps)
  expect(empty.results[0]).toMatchObject({ manifest: "no direct requirements reported" })
})

test("ambiguous owners, conflicting release notes and subpackages do not trigger requests", async () => {
  const { deps, calls } = fixture()
  for (const catalog of [
    [item([note()]), item([], old.slice(3))],
    [item([note(), note()])],
    [item([note("go/golang.org/x/crypto/ssh")])],
    [item([note("go/crypto/tls")])],
  ]) {
    expect((await checkGoHistory(catalog, deps)).results[0]).toMatchObject({ status: "blocked" })
  }
  await expect(checkGoHistory([], deps, { limit: 0 })).rejects.toThrow("positive integer")
  for (const cursor of ["", "go/../other", "npm/name"])
    await expect(checkGoHistory([], deps, { cursor })).rejects.toThrow("--cursor")
  expect(calls).toEqual([])
})

test("mismatched module declarations and prereleases cannot supply a verified release", async () => {
  const mismatch = fixture(old, "v2.1.0", "module other.example.org/pkg/v2\n")
  const report = await checkGoHistory([item([note()])], mismatch.deps)
  expect(report.errors[0]?.message).toContain("does not match")
  expect(report.results[0]).toMatchObject({ status: "unavailable" })
  expect(mismatch.calls).toEqual([mismatch.latest, mismatch.manifest])
  const preview = fixture(old, "v2.2.0-rc.1")
  expect((await checkGoHistory([item([note()])], preview.deps)).results[0])
    .toMatchObject({ status: "skipped", reason: "prerelease" })
  expect(preview.calls).toEqual([preview.latest])
})
