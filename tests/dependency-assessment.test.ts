import { expect, test } from "bun:test"
import { assessCells, type Scope } from "../scripts/assessment"
import { applyDependencyAssessments, dependencyIndex, dependencySummary } from "../scripts/dependencies"
import type { DirectDependency, VersionNote } from "../scripts/product"
import type { Capability, Entry, Status } from "../scripts/schema"

const source = "https://example.org/release"
const na: Capability = { status: "not-applicable", since_version: null, algorithm: null, note: "", sources: [] }
const citation = { url: source, title: "Release notes", published: null, accessed: "2026-12-03" }
const dependency = { value: "applicable", reason_code: "dependency", reason: "Uses a supplier." } as const

function capability(quote = "Version 1.2.3.", url = source): Capability {
  return { ...na, status: "not-pq", sources: [{ ...citation, url, quote }] }
}

function supplier(fields: Partial<Entry> = {}): Entry {
  return { id: "provider", name: "Provider", kind: "package", ecosystem: "npm", vendor: null, parent: null,
    uses_public_key_crypto: "yes", summary: "Example supplier", last_verified: "2026-12-03", confidence: "primary",
    latest_known_version: "1.2.3", registry: "npm/provider", key_exchange: capability(), signatures: na, ...fields }
}

function edge(fields: Partial<DirectDependency> = {}): DirectDependency {
  return { target: "npm/provider", constraint: "1.2.3", usage: "runtime", source, ...fields }
}

function consumer(...dependencies: DirectDependency[]): Entry {
  return supplier({ id: "client", registry: "npm/client", applicability: dependency, key_exchange: na, dependencies })
}

function assess(target: Entry, ...dependencies: DirectDependency[]) {
  const client = consumer(...dependencies)
  applyDependencyAssessments([client, target])
  if (!client.dependency_assessment) throw new Error("Expected a dependency assessment")
  return client.dependency_assessment
}

test("release evidence must mention the pinned version as a whole token", () => {
  for (const value of ["11.2.3", "1.2.30", "1.2.3.4", "0.1.2.3", "1.2.3-beta", "1.2.3+build", "1.2.3rc1"]) {
    const key_exchange = capability(`Release ${value}.`, `${source}/v${value}/notes`)
    expect(assess(supplier({ key_exchange }), edge()).status).toBe("needs-info")
  }
  for (const key_exchange of [capability(), capability("Release v1.2.3."), capability("Current release.", `${source}/v1.2.3/docs`)]) {
    expect(assess(supplier({ key_exchange, latest_known_version: "v1.2.3" }), edge()).status).toBe("not-pq")
  }
})

test("a stable release threshold does not certify its prerelease", () => {
  const key_exchange = { ...capability("Enabled by default."), status: "pq-default" as const, since_version: "1.2.3" }
  const pin = "1.2.3-rc.1"
  expect(assess(supplier({ latest_known_version: pin, key_exchange }), edge({ constraint: pin })).status).toBe("needs-info")
  expect(assess(supplier({ key_exchange }), edge()).status).toBe("pq-default")
  const classical = { ...capability("Uses a classical group."), since_version: "1.2.3" }
  expect(assess(supplier({ key_exchange: classical }), edge()).status).toBe("needs-info")
})

test("only exact registry pins or observed bundles bind a release", () => {
  const status = (registry: string, constraint: string, fields: Partial<DirectDependency> = {}) =>
    assess(supplier({ registry }), edge({ target: registry, constraint, ...fields })).status
  expect(status("pypi/provider", "==1.2.3")).toBe("not-pq")
  expect(status("pypi/provider", "== 1.2.3")).toBe("not-pq")
  expect(status("pypi/provider", "==1.2.3; sys_platform == 'win32'")).toBe("needs-info")
  expect(status("pypi/provider", "==1.2.*")).toBe("needs-info")
  expect(status("crates/provider", "1.2.3")).toBe("needs-info")
  expect(status("crates/provider", "1.2.3", { basis: "bundled-observed" })).toBe("not-pq")
  expect(status("crates/provider", "=1.2.3")).toBe("not-pq")
  expect(status("npm/provider", "==1.2.3")).toBe("needs-info")
  expect(status("npm/provider", "^1.2.3")).toBe("needs-info")
})

test("optional and inferred evidence cannot establish a binding or erase a separate runtime pin", () => {
  const direct = edge({ source: `${source}/runtime` })
  for (const extra of [edge({ usage: "possible" }), edge({ basis: "inferred" }), edge({ basis: "fingerprint-matched" })]) {
    expect(assess(supplier(), extra).waiting_on[0]).toMatchObject({ status: "needs-info", version: null })
    const a = assess(supplier(), extra, direct)
    expect(a).toEqual(assess(supplier(), direct, extra))
    expect(a.waiting_on).toHaveLength(1)
    expect(a.waiting_on[0]).toMatchObject({ status: "not-pq", version: "1.2.3", source: direct.source })
  }
  expect(assess(supplier(), direct, edge())).toEqual(assess(supplier(), edge(), direct))
})

test("a registry coordinate with multiple owners cannot be bound by input order", () => {
  const first = supplier()
  const second = supplier({ id: "other", key_exchange: { ...capability(), status: "pq-default" } })
  const client = consumer(edge())
  for (const entries of [[first, second], [second, first]]) {
    applyDependencyAssessments([...entries, client])
    expect(client.dependency_assessment?.waiting_on[0]).toMatchObject({ status: "needs-info", version: null })
  }
})

function release(fields: Partial<VersionNote> = {}): VersionNote {
  return { version: "1.1.0", released: null, source, key_exchange: capability("Earlier release."),
    signatures: na, summary: "Earlier release.", ...fields }
}

test("release notes without an old registry apply only to the same package", () => {
  const target = supplier({ versions: [release()], key_exchange: { ...capability(), status: "pq-default" } })
  expect(assess(target, edge({ constraint: "v1.1.0" })).status).toBe("not-pq")
  expect(assess(target, edge({ constraint: "1.0.0" })).status).toBe("needs-info")
  target.versions = [release({ registry: "npm/previous" })]
  expect(assess(target, edge({ constraint: "1.1.0" })).status).toBe("needs-info")
  expect(assess(target, edge({ target: "npm/previous", constraint: "1.1.0" })).status).toBe("not-pq")
  expect(assess(target, edge({ target: "npm/previous" })).status).toBe("needs-info")
})

test("a changed applicability or direct capability clears a previously computed inheritance", () => {
  const client = consumer(edge())
  const producer = supplier()
  applyDependencyAssessments([producer, client])
  expect(client.dependency_assessment?.status).toBe("not-pq")
  client.key_exchange = { ...capability(), status: "pq-default" }
  applyDependencyAssessments([producer, client])
  expect(client.dependency_assessment).toBeUndefined()
})

test("a dependency-only archive cannot substitute today's supplier assessment", () => {
  const target = supplier({ versions: [release({ registry: "npm/provider", key_exchange: na, applicability: dependency })] })
  const old = edge({ constraint: "1.1.0" })
  expect(assess(target, old).status).toBe("needs-info")
  target.versions = [release({ applicability: { value: "not-applicable", reason_code: "types-or-data-only", reason: "Types." } })]
  expect(assess(target, old).waiting_on).toEqual([])
  target.versions = [release(), release({ version: "v1.1.0", key_exchange: { ...capability(), status: "pq-default" } })]
  expect(assess(target, old).status).toBe("needs-info")
})

test("inheritance respects reviewed alternative groups and incomplete coverage within a scope", () => {
  const blocked: Scope["requirements"][number] = {
    id: "first", role: "client", capability: "key_exchange", group: "transport", version_constraint: "1.2.3",
    applies_when: "Default", feature: "Transport", source_refs: ["release"], selection: "selected",
    evaluation: { status: "blocked", bound_version: "1.2.3", note: "Unsupported.", source_refs: ["release"] },
    external: { name: "First", url: source },
  }
  const other: typeof blocked = { ...blocked, id: "second", external: { name: "Second", url: source },
    evaluation: { status: "met", bound_version: "1.2.3", note: "Supported.", source_refs: ["release"] } }
  const review: Scope["dependency_review"]["key_exchange"] = { status: "complete", note: "Documented.", source_refs: ["release"] }
  const cases: [Scope["requirements"], "partial" | "complete", Status][] = [
    [[blocked], "complete", "not-pq"],
    [[blocked, { ...other, selection: "eligible" }], "complete", "needs-info"],
    [[blocked, other], "complete", "pq-default"],
    [[blocked, { ...other, group: "separate" }], "complete", "not-pq"],
    [[other, { ...blocked, selection: "eligible", group: "separate" }], "complete", "needs-info"],
    [[other], "partial", "needs-info"],
  ]
  for (const [requirements, coverage, expected] of cases) {
    const client = consumer()
    client.scope_sources = [{ ...citation, quote: "Supplier selection.", id: "release" }]
    client.headline_scope = "transport"
    client.scopes = [{
      id: "transport", label: "Client", operation: "connect", plane: "data", roles: ["client"], role_coverage: "complete",
      role_source_refs: ["release"], applies_when: "Default", claims: [], requirements,
      dependency_review: { key_exchange: coverage === "complete" ? review : coverage,
        signatures: "unreviewed" },
    }]
    expect(assessCells(client).capabilities?.key_exchange.dependencies.status).toBe(expected)
    applyDependencyAssessments([client])
    expect(client.dependency_assessment?.status).toBe(expected)
  }
})

test("a summary distinguishes optional and build dependencies without changing the runtime assessment", () => {
  const index = dependencyIndex([supplier()])
  const summary = (...edges: DirectDependency[]) => dependencySummary(consumer(...edges), index).text
  const possible = edge({ usage: "possible" })
  const build = edge({ phase: "build" })
  expect(summary(possible)).toBe("Possible quantum-vulnerable dependencies: Provider.")
  expect(summary(build)).toBe("Quantum-vulnerable build dependencies: Provider.")
  expect(summary({ ...possible, phase: "build" })).toBe("Possible quantum-vulnerable build dependencies: Provider.")
  expect(summary(possible, edge(), build)).toBe(summary(edge(), build, possible))
  expect(summary(possible, edge(), build)).toBe("Quantum-vulnerable dependencies: Provider.")
})

test("a single-operation scope selects its own evidence even when the headline differs", () => {
  const scoped: Scope = {
    id: "transport",
    label: "Optional peer transport",
    operation: "tls",
    plane: "data",
    applies_when: "A peer connects.",
    roles: ["peer"],
    role_coverage: "complete",
    claims: [{
      role: "peer", capability: "key_exchange", status: "not-pq", basis: "primary",
      algorithm: "Classical exchange", since_version: null, note: "Peer exchange.",
      source_refs: ["transport-ref"],
    }],
    requirements: [],
    dependency_review: { key_exchange: "partial", signatures: "unreviewed" },
  }
  const exchange = assessCells(supplier({ key_exchange: na, signatures: capability(),
    headline_scope: scoped.id, scopes: [scoped] }))
  expect(exchange.feature).toBe("key_exchange")
  expect(exchange.cells.client).toMatchObject({ status: "not-pq", source_refs: ["transport-ref"] })
  expect(exchange.cells.dependencies.status).toBe("needs-info")
  const local: Scope = { ...scoped, id: "signer", roles: ["local"],
    claims: [{ role: "local", capability: "signatures", status: "not-pq", basis: "primary",
      note: "Local signing.", algorithm: "ECDSA", since_version: null, source_refs: ["signer-ref"] }] }
  const signing = assessCells(supplier({ headline_scope: local.id, scopes: [local] }))
  expect(signing.feature).toBe("signatures")
  expect(signing.capabilities?.signatures.local?.status).toBe("not-pq")
  expect(signing.cells.client.status).toBe("not-applicable")
  const noClaims = supplier({ key_exchange: na, headline_scope: scoped.id, scopes: [{ ...scoped, claims: [] }] })
  expect(assessCells(noClaims).feature).toBe("signatures")
})

test("inherited results label the same phase used for dependency assessment", () => {
  for (const phase of ["build", "runtime"] as const) {
    const item = consumer(edge({ phase }))
    item.applicability = { ...dependency, phase }
    applyDependencyAssessments([item, supplier()])
    const answer = assessCells(item)
    const label = phase === "build" ? "Build-time dependencies" : "Runtime dependencies"
    expect(answer.label).toBe(label)
    expect(answer.cells.dependencies.label).toBe(label)
    expect(answer.cells.dependencies.status).toBe("not-pq")
  }
})

test("an operation limited to the supplier build cannot decide a consumer's runtime", () => {
  const build = { ...dependency, phase: "build" as const }
  const target = supplier({ applicability: build })
  for (const constraint of ["1.2.3", "^1"]) {
    expect(assess(target, edge({ constraint }))).toMatchObject({ status: "needs-info", waiting_on: [] })
  }
  expect(dependencySummary(consumer(edge()), dependencyIndex([target])).text)
    .toBe("Quantum-vulnerable build dependencies: Provider.")
  const installer = consumer(edge({ phase: "build" }))
  installer.applicability = build
  applyDependencyAssessments([target, installer])
  expect(installer.dependency_assessment?.status).toBe("not-pq")
  const past = edge({ constraint: "1.1.0" })
  expect(assess(target, past).waiting_on[0]?.status).toBe("needs-info")
  target.versions = [release({ applicability: { ...dependency, phase: "runtime" } })]
  expect(assess(target, past).status).toBe("not-pq")
  expect(assess(target, edge({ constraint: "^1" })).waiting_on[0]?.status).toBe("needs-info")
  target.applicability = { ...dependency, phase: "runtime" }
  target.versions = [release({ applicability: build })]
  expect(assess(target, past).waiting_on).toEqual([])
  expect(assess(target, edge()).status).toBe("not-pq")
})

test("a local current Go module does not erase unknown pins on a previous registry", () => {
  const old = "go/gopkg.in/fixture.v4"
  const current = "go/github.com/example/fixture/v5"
  const local = { value: "not-applicable", reason_code: "no-network-no-public-key", reason: "Local." } as const
  const recorded = release({ registry: old, version: "v4.2.0", applicability: local, key_exchange: na })
  const target = supplier({ ecosystem: "go", registry: current, key_exchange: na, applicability: local,
    latest_known_version: "v5.0.0", versions: [recorded] })
  const historic = edge({ target: old, constraint: "v4.2.0" })
  expect(assess(target, historic).waiting_on).toEqual([])
  const unreviewed = edge({ target: old, constraint: "v4.1.0" })
  const active = edge({ target: current, constraint: "v5.0.0" })
  expect(assess(target, active, unreviewed).waiting_on).toMatchObject([
    { status: "needs-info", constraint: "v4.1.0", version: null },
  ])
  target.versions = [recorded, { ...recorded, version: "4.2.0" }]
  expect(assess(target, historic).waiting_on[0]?.status).toBe("needs-info")
  target.versions = [{ ...recorded, applicability: undefined, key_exchange: capability() }]
  expect(assess(target, historic).status).toBe("not-pq")
})

test("a dependency summary uses the pinned branch and keeps unseen pins unresolved", () => {
  const target = supplier({
    key_exchange: { ...capability(), status: "pq-opt-in" },
    versions: [release({ registry: "npm/previous" })],
  })
  const index = dependencyIndex([target])
  const previous = edge({ target: "npm/previous", constraint: "1.1.0" })
  expect(dependencySummary(consumer(previous), index).state).toBe("found")
  expect(dependencySummary(consumer(edge()), index).state).toBe("none-found")
  target.key_exchange = capability()
  const missing = { ...previous, constraint: "1.1.1" }
  expect(dependencySummary(consumer(missing), index).state).toBe("not-checked")
  expect(dependencySummary(consumer({ ...previous, usage: "possible" }), index).state).toBe(
    "not-checked",
  )
})
