import { createHash } from "node:crypto"
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { expect, test } from "bun:test"
import { assessEntry } from "../../cli/src/verdict"
import { publicEntry } from "../../../scripts/as-of"
import { entryFile, entryKey } from "../../../scripts/entry-text"
import { DEPENDENCY_INFERENCE_METHOD, DEPENDENCY_INFERENCE_SIGNAL, openFlags, parseFlags, type FlagRecord } from "../../../scripts/flags"
import type { DirectDependency } from "../../../scripts/product"
import type { Capability, Entry } from "../../../scripts/schema"
import { inferDependencyDefaults, type DependencyReceipt } from "../src/core/commands/dependency-inference"
import { dependencyReceipts } from "../src/core/dependency-receipts"
import { applyChange } from "../src/core/patch"
import { renderNewEntry } from "../src/core/template"
import { encodeChanges, type CatalogInput } from "../src/core/types"
import { inferencePlan } from "../src/inference-local"
import { applyJsonl, readCatalog } from "../src/local"

const date = "2026-12-11"
const digest = (text: string) => createHash("sha256").update(text).digest("hex")
const noEvidence: Capability = { status: "unknown", since_version: null, algorithm: null, note: "", sources: [] }
const source = { url: "https://example.net/classical/1.0", title: "Classical default in 1.0", quote: "ECDHE is the default.",
  published: null, accessed: date }
const supplied: Capability = { ...noEvidence, status: "not-pq", note: source.quote, sources: [source] }

const edge: DirectDependency = { target: "tool/provider", phase: "runtime", basis: "declared", usage: "runtime",
  source: "https://example.com/provider", constraint: "1.0" }
const consumer: Entry = { schema_version: 3, ecosystem: "tool", id: "consumer", name: "Consumer", kind: "software",
  vendor: "Consumer", parent: null, latest_known_version: "2.0", uses_public_key_crypto: "indirect",
  applicability: { value: "applicable", reason_code: "dependency", reason: "The service uses a network provider." },
  key_exchange: noEvidence, signatures: noEvidence, dependencies: [edge], summary: "Network service.", last_verified: date,
  status_changed: date, confidence: "unverified" }
const provider: Entry = { ...consumer, id: "provider", name: "Provider", vendor: "Provider", latest_known_version: "1.0",
  key_exchange: supplied, dependencies: [], confidence: "primary" }
const operation = { name: "tls", plane: "data", role: "client" } as const
const receipt: DependencyReceipt = { key: "tool/consumer", capability: "key_exchange", target: "tool/provider",
  edge: { target: edge.target, source: edge.source, constraint: edge.constraint }, selection: "main-runtime-network",
  consumerVersion: "2.0", supplierBinding: { kind: "release", version: "1.0" }, scope: "default TLS client traffic",
  operation, classicalDefault: "The provider uses classical ECDHE.",
  selectionEvidence: { url: edge.source, retrieved_at: `${date}T00:00:00Z`, value: "Network traffic uses the provider." },
  defaultEvidence: { url: source.url, retrieved_at: `${date}T00:00:00Z` } }

function item(entry: Entry): CatalogInput {
  const key = entryKey(entry)
  return { entry, key, path: `catalog/${key}.md`, text: "" }
}

type Input = Parameters<typeof inferDependencyDefaults>[0]
function plan(overrides: Partial<Input> = {}) {
  return inferDependencyDefaults({ date, catalog: [item(consumer), item(provider)], receipts: [receipt],
    observations: [], flags: [], digest, ...overrides }).changes
}

function activate(entry = consumer, changes = plan()) {
  const patch = changes.find((change) => change.op === "set")
  const flag = changes.find((change) => change.op === "flag" && "flag" in change)
  if (!patch || !flag || !("flag" in flag)) throw new Error("Expected an activation pair")
  const written = patch.fields.key_exchange as Capability
  const record: FlagRecord = { ...flag.flag, id: "1234567890abcdef", method: flag.method,
    key: flag.key, capability: flag.capability, state: "open", evidence: flag.evidence, opened: date }
  return { consumer: { ...entry, key_exchange: written }, flag: record }
}

test.each([
  ["runtime", edge, true],
  ["both", { ...edge, phase: "both" }, true],
  ["legacy runtime usage", { ...edge, phase: undefined }, true],
  ["explicit build overrides legacy runtime usage", { ...edge, phase: "build" }, false],
  ["possible without runtime phase", { ...edge, phase: undefined, usage: "possible" }, false],
  ["possible inferred main TLS path", { ...edge, usage: "possible", basis: "inferred" }, true],
  ["no provenance", { ...edge, basis: undefined }, false],
  ["hybrid component", { ...edge, relationship: "component" }, false],
  ["compatibility fallback", { ...edge, relationship: "fallback" }, false],
  ["another operation", { ...edge, relationship: "context", scope: "JOSE signatures" }, false],
] satisfies [string, DirectDependency, boolean][])("%s", (_name, dependency, inferred) => {
  const changes = plan({ catalog: [item({ ...consumer, dependencies: [dependency] }), item(provider)] })
  expect(changes.length).toBe(inferred ? 2 : 0)
})

test("bundled-only and generic fingerprints need a reviewed main runtime selection", () => {
  for (const basis of ["bundled-observed", "fingerprint-matched", "inferred"] as const) {
    expect(plan({ catalog: [item({ ...consumer, dependencies: [{ ...edge, basis, usage: "possible" }] }), item(provider)],
      receipts: [{ ...receipt, selection: "eligible-default" }] })).toEqual([])
  }
  expect(plan({ receipts: [] })).toEqual([])
  expect(plan({ excluded: new Set(["tool/consumer|tool/provider"]) })).toEqual([])
})

const platformEdge: DirectDependency = { ...edge, target: "tool/conscrypt", usage: "possible", basis: "inferred",
  relationship: "context", scope: "Android platform JSSE provider. The app's selected transport is unverified." }
const androidApp: Entry = { ...consumer, kind: "app", ecosystem: "android-apps", dependencies: [platformEdge],
  distributions: [{ platform: "android", store: "play", id: "example.app", url: "https://example.com/app" }] }
const androidTlsProvider = { ...provider, id: "conscrypt", name: "Android Conscrypt" }

test("reviewed vendor TLS evidence restores the prior assessment for matching Android apps", () => {
  const run = (app: Entry, overrides: Partial<Input> = {}) =>
    plan({ receipts: [], catalog: [item(app), item(androidTlsProvider)], ...overrides })
  const prior = { ...noEvidence, status: "needs-info" as const, note: "App transport needs review.",
    sources: [{ ...source, quote: "This app runs on Android." }] }
  const app = { ...androidApp, key_exchange: prior }
  const active = activate(app, run(app))
  const evidence = { url: "https://example.com/engineering/networking", summary: "Reviewed vendor transport report",
    retrieved_at: `${date}T00:00:00Z` }
  for (const review of [
    { ...evidence, vendor: "Consumer", kind: "first-party-pq-tls" as const },
    { ...evidence, vendor: "Consumer", kind: "bundled-network-stack" as const, app: entryKey(app) },
  ]) {
    const overrides = { flags: [active.flag], vendorTlsEvidence: [review] }
    expect(run(active.consumer, overrides)).toEqual([
      expect.objectContaining({ op: "flag", state: "resolved", evidence: [expect.objectContaining({ url: evidence.url })] }),
      expect.objectContaining({ op: "set", fields: { key_exchange: prior, status_changed: date },
        changelog: expect.objectContaining({ from: "not-pq", to: "needs-info" }) }),
    ])
    expect(run(app, { ...overrides, flags: [{ ...active.flag, state: "resolved" }] })).toEqual([])
    expect(run({ ...app, vendor: "Other Vendor" }, { vendorTlsEvidence: [review] })).toHaveLength(2)
    expect(run({ ...app, id: "another-app" }, overrides)).toHaveLength("app" in review ? 2 : 0)
  }
})

test("platform reference and general migration excerpts do not replace app TLS evidence", () => {
  const app = { ...androidApp, key_exchange: { ...noEvidence, sources: [
    { ...source, title: "Android system security", quote: "The module provides system TLS for Android." },
    { ...source, title: "Post-quantum transition", quote: "We are preparing the business for quantum-safe encryption." },
  ] } }
  const run = (entry: Entry) => plan({ receipts: [], catalog: [item(entry), item(androidTlsProvider)] })
  expect(run(app)).toHaveLength(2)
  const statement = { ...source, title: "Hybrid TLS rollout", quote: "We deployed post-quantum TLS for our app traffic.",
    kind: "status" as const, publisher: app.vendor }
  expect(run({ ...app, statements: [statement] })).toEqual([])
  expect(run({ ...app, statements: [{ ...statement, kind: "roadmap" }] })).toHaveLength(2)
  expect(run({ ...app, statements: [{ ...statement, publisher: "Unrelated" }] })).toHaveLength(2)
  expect(run({ ...app, statements: [{ ...statement, platforms: ["ios"] }] })).toHaveLength(2)
})

test("a possible Android platform TLS edge needs no app-specific receipt", () => {
  for (const phase of ["runtime", "both", undefined] as const) {
    const app = { ...androidApp, dependencies: [{ ...platformEdge, phase }] }
    const changes = plan({ receipts: [], catalog: [item(app), item(androidTlsProvider)] })
    expect(changes).toHaveLength(2)
    expect(changes).toContainEqual(expect.objectContaining({ op: "set", fields: expect.objectContaining({
      key_exchange: expect.objectContaining({ status: "not-pq", inference: expect.objectContaining({ supplier: "Android Conscrypt" }) }),
    }) }))
  }
})

test("a bundled Cronet dependency displaces the Android platform assumption", () => {
  const cronetEdge: DirectDependency = { ...edge, target: "tool/cronet", basis: "bundled-observed",
    constraint: "Bundled Cronet handles the app's main HTTPS traffic." }
  const app = { ...androidApp, dependencies: [platformEdge, cronetEdge] }
  const run = (supplier: Entry) => plan({ receipts: [], catalog: [item(app), item(androidTlsProvider), item(supplier)] })
  const cronet = { ...provider, id: "cronet", name: "Cronet" }
  expect(run({ ...cronet, key_exchange: noEvidence })).toEqual([])
  expect(run({ ...cronet, key_exchange: { ...supplied, status: "pq-default" } })).toEqual([])
  expect(run(cronet)).toContainEqual(expect.objectContaining({ op: "set", fields: expect.objectContaining({
    key_exchange: expect.objectContaining({ status: "not-pq", inference: expect.objectContaining({ supplier: "Cronet" }) }),
  }) }))
  const quote = "The app uses Cronet for its main outbound TLS traffic."
  const describedApp = { ...androidApp, key_exchange: { ...noEvidence, sources: [{ ...source, quote }] } }
  expect(plan({ receipts: [], catalog: [item(describedApp), item(androidTlsProvider), item(cronet)] })).toContainEqual(
    expect.objectContaining({ op: "set", fields: expect.objectContaining({
      key_exchange: expect.objectContaining({ inference: expect.objectContaining({ supplier: "Cronet" }) }),
    }) }))
})

test("platform TLS inference requires the matching OS, a runtime path, and no independent app verdict", () => {
  const run = (app: Entry, supplier = androidTlsProvider, observations: Input["observations"] = []) =>
    plan({ receipts: [], catalog: [item(app), item(supplier)], observations })
  for (const dependency of [{ ...platformEdge, phase: "build" as const },
    { ...platformEdge, relationship: "fallback" as const },
    { ...platformEdge, scope: "Possible Android platform TLS provider for signaling only" }]) {
    expect(run({ ...androidApp, dependencies: [dependency] })).toEqual([])
  }
  expect(run({ ...androidApp, ecosystem: "desktop-apps", distributions: [
    { platform: "windows", store: "winget", id: "Example.App", url: "https://example.com/app" },
  ] })).toEqual([])
  expect(run({ ...androidApp, key_exchange: { ...noEvidence, sources: [source] } })).toEqual([])
  expect(run(androidApp, androidTlsProvider, [{ key: entryKey(androidApp), capability: "key_exchange",
    version: "2.0", operation }])).toEqual([])
  for (const status of ["unknown", "pq-opt-in", "pq-default"] as const) {
    expect(run(androidApp, { ...androidTlsProvider, key_exchange: { ...supplied, status } })).toEqual([])
  }
  const windows = { ...androidApp, ecosystem: "desktop-apps", distributions: undefined,
    dependencies: [{ ...edge, target: "tool/schannel" }] } satisfies Entry
  const schannel = { ...provider, id: "schannel" }
  const windowsApp = { ...windows, distributions: [
    { platform: "windows", store: "winget", id: "Example.App", url: "https://example.com/app" },
  ] } satisfies Entry
  expect(run(windowsApp, schannel)).toHaveLength(2)
})

test("requires independently sourced red for the same capability and release", () => {
  for (const next of [
    { ...provider, key_exchange: noEvidence, signatures: supplied },
    { ...provider, key_exchange: { ...supplied, sources: [] } },
    { ...provider, latest_known_version: "2.0" },
    { ...provider, confidence: "unverified" as const },
    { ...provider, headline_scope: "rsa-password" },
  ]) expect(plan({ catalog: [item(consumer), item(next)] })).toEqual([])
  const alternate = { ...provider, id: "alternate", name: "Alternate", key_exchange: noEvidence }
  const possible = { ...edge, target: "tool/alternate" }
  expect(plan({ catalog: [item({ ...consumer, dependencies: [edge, possible] }), item(provider), item(alternate)],
    receipts: [receipt, { ...receipt, target: possible.target, edge: possible, selection: "eligible-default" }] })).toEqual([])
  const updated = { ...provider, latest_known_version: "2.0" }
  expect(plan({ catalog: [item(consumer), item(updated)],
    receipts: [{ ...receipt, supplierBinding: { kind: "release", version: "2.0" } }] })).toEqual([])
})

test("aliases resolve once and inferred suppliers cannot cascade", () => {
  const alias = { ...edge, target: "tool/alias" }
  const receipts = [{ ...receipt, edge: { ...receipt.edge, target: alias.target } }]
  const aliased = { ...provider, aliases: [alias.target] }
  expect(plan({ receipts, catalog: [item({ ...consumer, dependencies: [alias] }), item(aliased)] })).toHaveLength(2)
  expect(plan({ receipts, catalog: [item({ ...consumer, dependencies: [alias] }), item(aliased),
    item({ ...aliased, id: "other" })] })).toEqual([])
  const { consumer: inferred } = activate()
  const inferredSupplier = { ...provider, key_exchange: inferred.key_exchange, dependencies: [{ ...edge, target: "tool/consumer" }] }
  expect(plan({ catalog: [item(consumer), item(inferredSupplier)] })).toEqual([])
})

test("platform evidence, matching statements and accepted observations replace inference in their scope", () => {
  const active = activate()
  const base = { catalog: [item(active.consumer), item(provider)], flags: [active.flag] }
  expect(plan(base)).toEqual([])
  const observation = { key: receipt.key, capability: receipt.capability, version: "2.0", operation }
  expect(plan({ ...base, observations: [{ ...observation, operation: { ...operation, role: "server" } }] })).toEqual([])
  expect(plan({ ...base, observations: [{ ...observation, version: "1.0" }] })).toEqual([])
  expect(plan({ ...base, observations: [observation] })).toEqual([
    expect.objectContaining({ op: "flag", state: "resolved" }),
    expect.objectContaining({ op: "set", fields: { key_exchange: noEvidence, status_changed: date } }),
  ])
  const updated = { ...active.consumer, statements: [{ ...source, kind: "status" as const,
    publisher: "Consumer", quote: "Key exchange uses ML-KEM for all sessions." }] }
  expect(plan({ ...base, catalog: [item(updated), item(provider)] })).toHaveLength(2)
  const manual = { ...active.consumer, key_exchange: { ...supplied, note: "Independently reviewed." } }
  expect(plan({ ...base, catalog: [item(manual), item(provider)] })).toEqual([
    expect.objectContaining({ op: "flag", state: "resolved" }),
  ])
})

test("supplier upgrade restores the previous snapshot and a later activation has fresh flag identity", () => {
  const active = activate()
  for (const status of ["pq-opt-in", "pq-default", "unknown"] as const) {
    const next = { ...provider, key_exchange: { ...supplied, status } }
    expect(plan({ catalog: [item(active.consumer), item(next)], flags: [active.flag] })).toEqual([
      expect.objectContaining({ op: "flag", state: "resolved" }),
      expect.objectContaining({ op: "set", expect: expect.objectContaining({ key_exchange: active.consumer.key_exchange }),
        fields: { key_exchange: noEvidence, status_changed: date } }),
    ])
  }
  const reopened = plan({ flags: [{ ...active.flag, state: "resolved" }] })
    .find((change) => change.op === "flag" && "flag" in change)
  expect(reopened && "flag" in reopened && JSON.parse(reopened.flag.observed).generation).toBe(2)
})

test("exports only matching inference flags and reports an independent edit on its own evidence", () => {
  const active = activate()
  const flags = openFlags([active.flag])
  const result = publicEntry(active.consumer, new Map(), flags)
  expect(result.key_exchange.inference?.target).toBe(receipt.target)
  expect(result.open_flags).toEqual([expect.objectContaining({ signal: DEPENDENCY_INFERENCE_SIGNAL })])
  const edited = { ...active.consumer, key_exchange: { ...active.consumer.key_exchange, note: "Independent note." } }
  expect(publicEntry(edited, new Map(), flags)).toMatchObject({ overall_status: "needs-info", open_flags: [] })
})

test("production receipts apply in one validated batch and render with inferred evidence", () => {
  const root = mkdtempSync(join(tmpdir(), "diq-inference-"))
  function writeEntry(entry: Entry) {
    const path = join(root, entryFile(entry))
    mkdirSync(join(path, ".."), { recursive: true })
    writeFileSync(path, renderNewEntry(entry))
  }
  try {
    mkdirSync(join(root, "scripts"))
    writeFileSync(join(root, "scripts/duplicate-allowlist.json"), "{}\n")
    const metadata = { description: null, description_source: null, latest_known_version: null,
      latest_known_version_source: null, latest_known_version_checked: null, aliases: [] }
    for (const receipt of dependencyReceipts) {
      const [ecosystem, id] = receipt.key.split("/")
      const [targetEcosystem, targetId] = receipt.target.split("/")
      const android = ecosystem === "android-apps"
      const distribution = android ?
        { platform: "android", store: "play", id, url: `https://play.google.com/store/apps/details?id=${id}` } as const :
        { platform: "windows", store: "microsoft-store", id: "9N74NHXCH1N6", url: "https://apps.microsoft.com/detail/9N74NHXCH1N6" } as const
      writeEntry({ ...consumer, ...metadata, ecosystem, id, name: id, kind: "app",
        latest_known_version: receipt.consumerVersion,
        latest_known_version_source: receipt.consumerVersion ? distribution.url : null,
        latest_known_version_checked: receipt.consumerVersion ? date : null,
        distributions: [distribution], registry: `${distribution.store}/${distribution.id}`,
        dependencies: [{ ...receipt.edge, usage: "possible", phase: "runtime", basis: android ? "inferred" : "declared" }] })
      const defaultSource = { ...source, id: "classical-default", url: receipt.defaultEvidence.url }
      const { name, plane, role } = receipt.operation
      const scope = receipt.supplierScope
      writeEntry({ ...provider, ...metadata, ecosystem: targetEcosystem, id: targetId, name: targetId, kind: "protocol",
        key_exchange: { ...supplied, sources: [defaultSource] },
        ...(scope ? { headline_scope: scope, scopes: [{ id: scope, label: scope, operation: name, plane,
          applies_when: "Stock handshake.", roles: [role], role_coverage: "complete", role_source_refs: [defaultSource.id],
          claims: [{ role, capability: "key_exchange", status: "not-pq", basis: "primary", source_refs: [defaultSource.id],
            note: supplied.note, since_version: null, algorithm: null }],
          dependency_review: { key_exchange: "unreviewed", signatures: "unreviewed" }, requirements: [] }] } : {}) })
    }
    const before = readCatalog(root)
    const result = inferencePlan(before, date, [], () => undefined)
    const receiptKeys = dependencyReceipts.map(({ key }) => key).sort()
    expect(result.changes.filter(({ op }) => op === "set").map(({ key }) => key).sort()).toEqual(receiptKeys)
    expect(result.entries_by_ecosystem).toEqual({ "android-apps": 1, "desktop-apps": 1 })
    const patch = result.changes.find(({ op }) => op === "set")!
    const text = before.find(({ path }) => path === patch.path)!.text
    expect(() => applyChange(text, patch)).toThrow("validated batch")
    expect(() => applyJsonl(root, encodeChanges([patch]), { date, dryRun: false })).toThrow("Stale or incomplete")
    expect(readFileSync(join(root, patch.path), "utf8")).toBe(text)

    const edges = before.find(({ path }) => path === patch.path)!.entry.dependencies
    const weakened = edges?.map((dependency) => ({ ...dependency, relationship: "context" }))
    const planEdit = { op: "set", key: patch.key, path: patch.path, method: "agent: test changed path",
      evidence: patch.evidence, fields: { dependencies: weakened } } as const
    applyJsonl(root, JSON.stringify(planEdit), { date, dryRun: false })
    const batch = encodeChanges(result.changes)
    expect(() => applyJsonl(root, batch, { date, dryRun: false })).toThrow("Stale or incomplete")
    applyJsonl(root, JSON.stringify({ ...planEdit, fields: { dependencies: edges } }), { date, dryRun: false })

    const dry = applyJsonl(root, batch, { date, dryRun: true })
    expect(dry.results.every(({ status }) => status === "applied")).toBe(true)
    expect(applyJsonl(root, batch, { date, dryRun: false }).results).toEqual(dry.results)
    const after = readCatalog(root).filter(({ key }) => receiptKeys.includes(key))
    for (const { entry } of after) {
      expect(assessEntry(entry).keyExchange).toMatchObject({ status: "not-pq", basis: "inferred-from-dependency" })
      expect(entry.confidence).toBe("unverified")
    }
    const flags = parseFlags(readFileSync(join(root, "flags.jsonl"), "utf8"))
    expect(flags.every(({ signal, method }) => signal === DEPENDENCY_INFERENCE_SIGNAL && method === DEPENDENCY_INFERENCE_METHOD)).toBe(true)
    expect(inferencePlan(readCatalog(root), date, flags, () => undefined).changes).toEqual([])
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})
