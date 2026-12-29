import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields, renderEntry } from "../../../scripts/entry-text"
import type { DirectDependency } from "../../../scripts/product"
import type { Entry } from "../../../scripts/schema"
import { updateDependencies } from "../src/core/commands/dependencies"
import { applyChange } from "../src/core/patch"
import type { CatalogInput } from "../src/core/types"
import fixtures from "./fixtures/declared-dependencies.json"

const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry
const date = "2026-12-10"
const fixture = fixtures.npm
const reviewed: DirectDependency = {
  target: "npm/bufferutil", constraint: "^4.0.1", usage: "runtime", phase: "build", basis: "declared",
  source: "https://registry.npmjs.org/ws/8.0.0", relationship: "component", scope: "Fixture build helper",
}

function item(dependencies: DirectDependency[], overrides: Partial<Entry> = {}): CatalogInput {
  const entry = { ...base, id: fixture.name, registry: "npm/ws", latest_known_version: fixture.version,
    dependencies, ...overrides }
  return { entry, key: entryKey(entry), path: entryFile(entry), text: renderEntry(entry) }
}

function replay({ body, retrieved_at }: { body: unknown; retrieved_at: string }) {
  return { now: () => Date.parse(retrieved_at), fetch: async () =>
    typeof body === "string" ? new Response(body) : Response.json(body) }
}

test.each([reviewed, { ...reviewed, basis: undefined }, { ...reviewed, source: fixture.url }])(
  "refreshes the registry fields while retaining a reviewed phase and scope %#", async (prior) => {
    const input = item([prior])
    const result = await updateDependencies({ catalog: [input], date }, replay(fixture))
    expect(result.errors).toEqual([])
    const [change] = result.changes
    if (change?.op !== "set") throw new Error("Expected a declaration refresh")
    expect(change.fields.dependencies).toContainEqual({ ...reviewed, source: fixture.url, usage: "possible" })
    expect(change.fields.dependencies).not.toContainEqual(prior)
    const applied = applyChange(input.text, change)
    if (applied.state !== "changed" || !applied.entry) throw new Error("Expected a valid updated entry")
    const again = await updateDependencies({ catalog: [{ ...input, text: applied.text, entry: applied.entry }], date },
      replay(fixture))
    expect(again.changes).toEqual([])
    expect(again.skipped).toEqual([{ key: input.key, reason: "same dependencies" }])
  },
)

test("a new constraint carries the reviewed relationship but no longer inherits a phase", async () => {
  const prior = { ...reviewed, constraint: "^3.0.0" }
  const [change] = (await updateDependencies({ catalog: [item([prior])], date }, replay(fixture))).changes
  if (change?.op !== "set") throw new Error("Expected a declaration refresh")
  const edge = (change.fields.dependencies as DirectDependency[]).find(({ target }) => target === prior.target)
  expect(edge).toMatchObject({ constraint: reviewed.constraint, usage: "possible", relationship: prior.relationship,
    scope: prior.scope, source: fixture.url })
  expect(edge).not.toHaveProperty("phase")
})

test("independent rows with the same target retain their own scopes and never annotate a registry edge", async () => {
  const manual = { ...reviewed, source: "https://example.org/docs", scope: "Manual scope" }
  const observed = { ...reviewed, basis: "bundled-observed" as const, scope: "Bundled copy" }
  const input = item([manual, observed, { ...reviewed, relationship: undefined, scope: "Reviewed scope" }])
  const [change] = (await updateDependencies({ catalog: [input], date }, replay(fixture))).changes
  if (change?.op !== "set") throw new Error("Expected a declaration refresh")
  const edges = change.fields.dependencies as DirectDependency[]
  expect(edges).toContainEqual(manual)
  expect(edges).toContainEqual(observed)
  const refreshed = edges.find(({ source }) => source === fixture.url)
  expect(refreshed?.scope).toBe("Reviewed scope")
  expect(refreshed).not.toHaveProperty("relationship")
})

test("a fresh Cargo declaration overrides phase and usage from the legacy release API", async () => {
  const crate = fixtures.crates
  const old = { ...reviewed, source: "https://crates.io/api/v1/crates/reqwest/0.9.0/dependencies",
    target: "crates/base64", constraint: "^0.23", usage: "possible" as const }
  const input = item([old], { ecosystem: "crates", id: crate.name,
    registry: "crates/reqwest", latest_known_version: crate.version })
  const [change] = (await updateDependencies({ catalog: [input], date }, replay(crate))).changes
  if (change?.op !== "set") throw new Error("Expected a declaration refresh")
  expect(change.fields.dependencies).toContainEqual({ ...old, phase: "runtime", usage: "runtime", source: crate.url })
})

test("a formula refresh leaves declarations from other Homebrew formulae alone", async () => {
  const other = { ...reviewed, source: "https://formulae.brew.sh/api/formula/openssl@4.json" }
  const input = item([other], { ecosystem: "tool", id: "curl", kind: "software", registry: undefined })
  const [change] = (await updateDependencies({ catalog: [input], date }, replay(fixtures.homebrew))).changes
  if (change?.op !== "set") throw new Error("Expected a formula refresh")
  expect(change.fields.dependencies).toContainEqual(other)
})

test.each(["@fixture%2fclient", "@fixture/client", "%40fixture%2Fclient"])(
  "normalizes only version endpoints for scoped npm coordinate %s", async (name) => {
    const source = `https://registry.npmjs.org/${name}/1.0.0`
    const archive = { ...reviewed, source: "https://registry.npmjs.org/@fixture/client/-/client-1.0.0.tgz" }
    const other = { ...reviewed, source: "https://registry.npmjs.org/@other%2Fclient/1.0.0" }
    const input = item([{ ...reviewed, source }, archive, other],
      { id: "@fixture/client", registry: "npm/@fixture/client" })
    const metadata = { ...fixture, body: { ...fixture.body, name: "@fixture/client" } }
    const [change] = (await updateDependencies({ catalog: [input], date }, replay(metadata))).changes
    if (change?.op !== "set") throw new Error("Expected a declaration refresh")
    const edges = change.fields.dependencies as DirectDependency[]
    expect(edges).toContainEqual(archive)
    expect(edges).toContainEqual(other)
    expect(edges.some((edge) => edge.source === source)).toBe(false)
    expect(edges).toContainEqual({ ...reviewed, usage: "possible",
      source: `https://registry.npmjs.org/%40fixture%2Fclient/${fixture.version}` })
  },
)

test("two declarations for one target keep the scope for their own constraint", async () => {
  const pypi = fixtures.pypi
  const one = { ...reviewed, target: "pypi/fixture", constraint: ">=1; python_version < '3.11'",
    source: "https://pypi.org/pypi/httpx/0.28.0/json" }
  const two = { ...one, scope: "Fixture Python 3.11 only", constraint: ">=2; python_version >= '3.11'" }
  const input = item([one, two], { id: pypi.name, ecosystem: "pypi", registry: "pypi/httpx",
    latest_known_version: pypi.version })
  const metadata = { ...pypi, body: { info: { ...pypi.body.info,
    requires_dist: [`fixture${one.constraint}`, `fixture${two.constraint}`] } } }
  const [change] = (await updateDependencies({ catalog: [input], date }, replay(metadata))).changes
  if (change?.op !== "set") throw new Error("Expected a declaration refresh")
  expect(change.fields.dependencies).toEqual([one, two].map((row) => ({ ...row, source: pypi.url, usage: "possible" })))
})

test.each([reviewed.constraint, "^2.0.0"])(
  "conflicting reviews for one target cannot silently overwrite each other (%s)", async (constraint) => {
    const conflict = { ...reviewed, constraint, scope: "Other scope" }
    const previous = { ...reviewed, constraint: constraint === reviewed.constraint ? constraint : "^3.0.0" }
    const input = item([previous, conflict])
    const result = await updateDependencies({ catalog: [input], date }, replay(fixture))
    expect(result.changes).toEqual([])
    expect(result.errors).toHaveLength(1)
    expect(result.errors[0]?.message).toContain("Conflicting dependency annotations")
    expect(input.entry.dependencies).toEqual([previous, conflict])
  },
)

test("a rejected coordinate reports incomplete coverage without cancelling healthy dependencies", async () => {
  const bad = item([], { ecosystem: "crates", id: "fixture", registry: "crates/invalid/subpath" })
  const result = await updateDependencies({ catalog: [bad, item([])], date }, replay(fixture))
  expect(result.errors).toHaveLength(1)
  expect(result.errors[0]?.message).toContain("Invalid crate name")
  expect(result.skipped).toEqual([])
  expect(result.sources_succeeded).toBe(1)
  expect(result.changes.map(({ key }) => key)).toEqual(["npm/ws"])
})
