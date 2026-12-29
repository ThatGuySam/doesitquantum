import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields } from "../../../scripts/entry-text"
import type { DirectDependency } from "../../../scripts/product"
import type { Entry } from "../../../scripts/schema"
import { catalogCoverage } from "../src/core/commands/coverage"
import type { CatalogInput } from "../src/core/types"

const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry
const date = "2026-12-31"
const source = { url: "https://example.org/source", title: "Reference", published: "2000-01-01", accessed: date }
const unknown = { ...base.key_exchange, status: "unknown" as const, sources: [source] }

function item(id: string, fields: Partial<Entry> = {}): CatalogInput {
  const entry = { ...base, id, name: id, registry: "npm/" + id, last_verified: date, latest_known_version_checked: date,
    key_exchange: unknown, signatures: unknown, ...fields }
  return { entry, path: entryFile(entry), key: entryKey(entry), text: "" }
}

function edge(target: string, fields: Partial<DirectDependency> = {}): DirectDependency {
  return { target, constraint: "*", usage: "runtime", source: source.url, ...fields }
}

test("coverage uses UTC access and verification dates and leaves the 30th day current", () => {
  const fresh = { ...source, accessed: "2026-12-01" }
  const catalog = [item("client", { latest_known_version_checked: fresh.accessed, last_verified: fresh.accessed,
    key_exchange: { ...unknown, sources: [fresh] }, signatures: { ...unknown, sources: [fresh] } })]
  const before = structuredClone(catalog)
  expect(catalogCoverage(catalog, { date }).review.evidence.total).toBe(0)
  const evidence = catalogCoverage(catalog, { date, maxAgeDays: 29 }).review.evidence
  expect(evidence).toMatchObject({ as_of: date, max_age_days: 29, affected_entries: 1, total: 4, counts: { stale: 4 } })
  expect(evidence.findings.map(({ field }) => field)).toEqual([
    "key_exchange.sources[0].accessed", "last_verified", "latest_known_version_checked", "signatures.sources[0].accessed",
  ])
  expect(evidence.findings[0]).toEqual({ key: "npm/client", field: "key_exchange.sources[0].accessed",
    status: "unknown", reason: "stale", date: fresh.accessed, age_days: 30, url: fresh.url })
  expect(catalog).toEqual(before)
})

test("coverage separates missing, invalid and future dates from overdue work on current evidence", () => {
  const catalog = [item("client", { last_verified: "2026-02-29", latest_known_version_checked: null,
    signatures: { ...unknown, sources: [{ ...source, accessed: "2027-01-01" }] },
    key_exchange: { ...unknown, sources: [{ ...source, accessed: "" }] },
    scope_sources: [{ ...source, accessed: "2026-11-30" }],
    statements: [{ ...source, accessed: "2026-11-29", quote: "Example", publisher: "Example", kind: "roadmap" }],
  })]
  const { findings } = catalogCoverage(catalog, { date }).review.evidence
  expect(findings.map(({ field, reason, age_days }) => [field, reason, age_days])).toEqual([
    ["last_verified", "invalid-date", null],
    ["signatures.sources[0].accessed", "future-date", -1],
    ["key_exchange.sources[0].accessed", "missing-date", null],
    ["latest_known_version_checked", "missing-date", null],
    ["statements[0].accessed", "stale", 32],
    ["scope_sources[0].accessed", "stale", 31],
  ])
})

test("unanswered questions are review leads, with missing quotes scoped to claims", () => {
  const catalog = [item("client", {
    key_exchange: { ...unknown, status: "pq-opt-in" },
    signatures: { ...unknown, sources: [] },
  }), item("offline", {
    ecosystem: "tool", registry: undefined, latest_known_version: null, latest_known_version_source: null,
    latest_known_version_checked: null, signatures: { ...unknown, status: "not-applicable", sources: [] },
  })]
  expect(catalogCoverage(catalog, { date }).review.evidence.findings).toEqual([
    { key: "npm/client", field: "key_exchange.sources[0].quote", reason: "missing-quote",
      status: "pq-opt-in", date: null, age_days: null, url: source.url },
    { key: "npm/client", field: "signatures.sources", reason: "missing-source",
      status: "unknown", date: null, age_days: null },
  ])
})

test("release lookups belong in update metadata, historical evidence needs stable links", () => {
  const url = "https://proxy.golang.org/example.org/library/@latest"
  const statement = { ...source, url, quote: '"Version":"v1.2.3"' }
  const version = { version: "v1.2.3", released: null, source: url + "#history", summary: "Archived.",
    key_exchange: unknown, signatures: unknown, scope_sources: [{ ...source, accessed: "2026-11-15" }] }
  const client = item("client", {
    latest_known_version_source: url,
    scope_sources: [statement, { ...statement, quote: "a module" },
      { ...statement, url: "https://registry.npmjs.org/@org/project/latest", quote: "1.2.3" },
      { ...statement, url: "https://github.com/org/repo/releases/latest", quote: "v1.2.3" },
      { ...statement, url: "https://api.github.com/repos/org/repo/releases/latest", quote: "v1.2.3" },
      { ...statement, url: "https://proxy.golang.org.example.org/example.org/library/@latest" }],
    versions: [version, { ...version, source: "https://proxy.golang.org/example.org/library/@v/v1.2.3.info",
      scope_sources: [], signatures: { ...unknown, sources: [] } }],
  })
  const evidence = catalogCoverage([client], { date }).review.evidence
  expect(evidence.counts["moving-release"]).toBe(5)
  expect(evidence.findings.map((row) => row.field)).toEqual([
    "scope_sources[0].url", "scope_sources[2].url", "scope_sources[3].url", "scope_sources[4].url",
    "versions[0].source", "versions[0].scope_sources[0].accessed", "versions[1].signatures.sources",
  ])
})

test("discovery ranks distinct runtime consumers ahead of optional fanout and collapses repeated constraints", () => {
  const catalog = ["z", "c", "a", "d", "b"].map((id) => item(id, { dependencies: [
    edge("npm/optional", { usage: "possible" }),
    edge("npm/shared", { phase: "build" }),
    edge("npm/shared", { constraint: "^1" }),
    edge("npm/shared", { basis: "inferred" }),
    ...(id === "a" ? [edge("npm/b"), edge("npm/one")] : []),
    edge("npm/related", { relationship: "component" }),
    edge("npm/build", { phase: "build" }),
  ] }))
  const before = structuredClone(catalog)
  const { candidates } = catalogCoverage(catalog, { date }).review.discovery
  expect(candidates.map(({ target }) => target)).toEqual(["npm/shared", "npm/one", "npm/optional", "npm/build", "npm/related"])
  expect(candidates[0]).toEqual({ target: "npm/shared", consumers: 5,
    by_usage: { runtime: 5, possible: 0, build: 0, context: 0 },
    examples: ["npm/a", "npm/b", "npm/c"].map((key) => ({ key, usage: "runtime" })) })
  expect(catalog).toEqual(before)
})

test("discovery keeps build, indirect and contextual references distinct", () => {
  const dependencies = [edge("npm/shared")]
  const catalog = [
    item("app", { dependencies }),
    item("builder", { dependencies, applicability: { value: "applicable", reason_code: "dependency", phase: "build", reason: "Install step." } }),
    item("reader", { dependencies, applicability: { value: "not-applicable", reason_code: "local-only", reason: "Local." } }),
    item("inferred", { dependencies: [edge("npm/shared", { basis: "inferred" })] }),
    item("fingerprint", { dependencies: [edge("npm/shared", { basis: "fingerprint-matched" })] }),
  ]
  const { candidates } = catalogCoverage(catalog, { date }).review.discovery
  expect(candidates[0]).toEqual({ target: "npm/shared", consumers: 5,
    by_usage: { runtime: 1, possible: 2, build: 1, context: 1 },
    examples: [{ key: "npm/app", usage: "runtime" }, { key: "npm/fingerprint", usage: "possible" },
      { key: "npm/inferred", usage: "possible" }] })
})

test("discovery matches registry identities, aliases, version registries and store IDs without guessing from names", () => {
  const known = item("known", { name: "misleading", registry: "npm/registry", aliases: ["pypi/alias-name", "crates/other-lib"],
    versions: [{ version: "0.1", released: null, source: source.url, key_exchange: unknown, signatures: unknown,
      summary: "Legacy version.", registry: "npm/legacy" }],
    distributions: [{ platform: "ios", store: "app-store", id: "6753807741", url: "https://apps.apple.com/app/id6753807741" }] })
  const go = item("provider", { registry: "go/github.com/Owner/Provider/Lib" })
  const client = item("client", { dependencies: [
    "npm/known", "npm/registry", "pypi/Alias_Name", "crates/other_lib", "npm/legacy", "app-store/6753807741",
    "npm/misleading", "go/github.com/owner/provider/Lib", "go/github.com/owner/provider/lib",
  ].map((target) => edge(target)) })
  const { candidates } = catalogCoverage([known, go, client], { date }).review.discovery
  expect(candidates.map(({ target }) => target)).toEqual(["go/github.com/owner/provider/lib", "npm/misleading"])
})

test("limits preserve totals and determinism and skip low-priority work while recognizing known IDs", () => {
  const catalog = [
    item("low", { priority: "low", last_verified: "2020-01-01", dependencies: [edge("npm/ignored")] }),
    item("b", { last_verified: "2026-11-30", dependencies: [edge("npm/beta"), edge("npm/low")] }),
    item("a", { signatures: { ...unknown, sources: [] }, dependencies: [edge("npm/alpha")] }),
  ]
  const result = catalogCoverage(catalog, { date })
  expect(catalogCoverage(catalog.toReversed(), { date })).toEqual(result)
  const { review, ...unchanged } = catalogCoverage(catalog, { date, limit: 1 })
  expect({ ...unchanged, review: result.review }).toEqual(result)
  expect(review.evidence).toEqual({ ...result.review.evidence, total: 2, findings: result.review.evidence.findings.slice(0, 1) })
  expect(review.evidence.findings[0]?.field).toBe("last_verified")
  expect(review.discovery).toEqual({ ...result.review.discovery, total: 2, candidates: result.review.discovery.candidates.slice(0, 1) })
  expect(review.discovery.candidates[0]?.target).toBe("npm/alpha")
})

test("only a scoped context relationship resolves an applicability contradiction for that edge", () => {
  const supplier = item("supplier", { aliases: ["go/example.org/shared"] })
  const context = edge("go/example.org/shared", { relationship: "context", scope: "Only the integer set helper is imported." })
  const local = (id: string, ...dependencies: DirectDependency[]) => item(id, {
    applicability: { value: "not-applicable", reason_code: "no-network-no-public-key", reason: "Data structures." },
    dependencies,
  })
  const catalog = [
    supplier,
    local("explained", context),
    local("unscoped", { ...context, scope: undefined }),
    local("blank", { ...context, scope: "   " }),
    local("component", { ...context, relationship: "component" }),
    local("fallback", { ...context, relationship: "fallback" }),
    local("declared", { ...context, relationship: undefined }),
    local("mixed", context, edge("npm/supplier", { usage: "possible", phase: "build" })),
  ]
  expect(catalogCoverage(catalog, { date }).review.applicability).toEqual([
    "npm/blank", "npm/component", "npm/declared", "npm/fallback", "npm/mixed", "npm/unscoped",
  ])
})

test("coverage rejects invalid review options even for an empty catalog", () => {
  expect(() => catalogCoverage([], { date: "2026-02-29" })).toThrow("--date")
  for (const bad of [0, -1, 1.5, NaN, Infinity]) {
    expect(() => catalogCoverage([], { maxAgeDays: bad })).toThrow("--max-age-days")
    expect(() => catalogCoverage([], { limit: bad })).toThrow("--limit")
  }
})
