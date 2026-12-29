import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields, renderEntry } from "../../../scripts/entry-text"
import type { DirectDependency } from "../../../scripts/product"
import type { Entry } from "../../../scripts/schema"
import { catalogCoverage } from "../src/core/commands/coverage"
import { updateDependencies } from "../src/core/commands/dependencies"
import { PACKAGE_ECOSYSTEMS } from "../src/core/map"
import { applyChange } from "../src/core/patch"
import { encodeChanges, type CatalogInput } from "../src/core/types"
import fixtures from "./fixtures/declared-dependencies.json"
import identityFixtures from "./fixtures/dependency-identity.json"

const date = "2026-12-09"
const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry
const recordedEdge: DirectDependency = {
  target: "tool/openssl", constraint: "*", usage: "runtime", basis: "bundled-observed", source: "https://example.org/bundle",
}

function item(fields: Partial<Entry>): CatalogInput {
  const entry = { ...base, ...fields }
  return { entry, key: entryKey(entry), path: entryFile(entry), text: renderEntry(entry) }
}

function replay(fixture: { url: string; retrieved_at: string; body: unknown }) {
  return {
    now: () => Date.parse(fixture.retrieved_at),
    fetch: async (url: URL | Request | string) => {
      expect(String(url)).toBe(fixture.url)
      return typeof fixture.body === "string" ? new Response(fixture.body) : Response.json(fixture.body)
    },
  }
}

test.each([...PACKAGE_ECOSYSTEMS])("reads %s dependencies for the exact release and preserves observations", async (ecosystem) => {
  const fixture = fixtures[ecosystem]
  const manual: DirectDependency = {
    target: "standard/x25519", constraint: "*", usage: "possible", basis: "declared",
    source: "https://raw.githubusercontent.com/example/project/main/provider.rs", relationship: "fallback",
  }
  const archive: DirectDependency = {
    target: "tool/optional", constraint: "*", usage: "runtime", basis: "declared",
    source: "https://registry.npmjs.org/example/-/example-1.tgz",
  }
  const target = item({ ecosystem, id: fixture.name, name: fixture.name, registry: `${ecosystem}/${fixture.name}`,
    latest_known_version: fixture.version, dependencies: [
      recordedEdge, manual, archive, { target: "tool/age", constraint: "*", usage: "runtime", source: fixture.url },
    ] })
  const input = { date, catalog: [target, item({ id: "no-coordinate", registry: undefined })] }
  const result = await updateDependencies(input, replay(fixture))
  expect(result.errors).toEqual([])
  expect(result.changes).toHaveLength(1)
  const [change] = result.changes
  if (change?.op !== "set") throw new Error("Expected dependency change")
  expect(change.expect).toMatchObject({ dependencies: target.entry.dependencies, latest_known_version: fixture.version })
  const edges = change.fields.dependencies as DirectDependency[]
  expect(edges).toContainEqual(recordedEdge)
  expect(edges.some(({ target }) => target === "tool/age")).toBe(false)
  expect(edges.map(({ target }) => target)).toEqual(edges.map(({ target }) => target).sort())
  expect(edges).toContainEqual(manual)
  expect(edges).toContainEqual(archive)
  const declared = edges.filter((edge) => edge.basis === "declared" && edge.target !== manual.target && edge.target !== archive.target)
  expect(declared.length).toBeGreaterThan(0)
  expect(declared.every(({ source }) => source === fixture.url)).toBe(true)
  if (ecosystem === "npm" || ecosystem === "pypi" || ecosystem === "crates") {
    expect(declared.some(({ usage }) => usage === "possible")).toBe(true)
  }
  if (ecosystem === "go") expect(declared.some(({ target }) => target === "go/golang.org/x/sys")).toBe(false)
  if (ecosystem === "crates") {
    expect(declared).toEqual(expect.arrayContaining([
      expect.objectContaining({ target: "crates/base64", phase: "runtime", usage: "runtime" }),
      expect.objectContaining({ target: "crates/doc-comment", phase: "build", usage: "possible" }),
      expect.objectContaining({ target: "crates/tokio", phase: "both", usage: "possible" }),
    ]))
  }
  const applied = applyChange(target.text, change)
  if (applied.state !== "changed" || !applied.entry) throw new Error("Expected applied dependency change")
  const again = await updateDependencies({ date, catalog: [{ ...target, entry: applied.entry, text: applied.text }] }, replay(fixture))
  expect(again.changes).toEqual([])
  expect(encodeChanges((await updateDependencies(input, replay(fixture))).changes)).toBe(encodeChanges(result.changes))
})

test("uses only runtime Homebrew declarations and maps listed formula targets", async () => {
  const fixture = fixtures.homebrew
  const target = item({ id: "curl", ecosystem: "tool", kind: "software", registry: undefined, dependencies: undefined })
  const result = await updateDependencies({ date, catalog: [target] }, replay(fixture))
  expect(result.errors).toEqual([])
  const [change] = result.changes
  if (change?.op !== "set") throw new Error("Expected formula dependency change")
  const edges = change.fields.dependencies as DirectDependency[]
  expect(edges).toContainEqual({ target: "tool/openssl", constraint: "*", usage: "runtime", basis: "declared", source: fixture.url })
  expect(edges.some(({ target }) => target.startsWith("homebrew/"))).toBe(true)
  expect(edges.some(({ target }) => target === "homebrew/pkgconf")).toBe(false)
  expect(edges.every(({ usage }) => usage === "runtime")).toBe(true)
  expect(change.expect?.dependencies).toBeNull()
  expect(applyChange(target.text, change).state).toBe("changed")
  const stale = item({ ...target.entry, dependencies: [recordedEdge] })
  expect(applyChange(stale.text, change).state).toBe("stale")
})

test("preserves a Homebrew formula token containing a plus sign", async () => {
  const fixture = identityFixtures["homebrew-plus-token"]
  const target = item({ id: "putty", ecosystem: "tool", kind: "software", registry: undefined, dependencies: undefined })
  const result = await updateDependencies({ date, catalog: [target] }, replay(fixture))
  expect(result.errors).toEqual([])
  const [change] = result.changes
  if (change?.op !== "set") throw new Error("Expected formula dependency change")
  expect(change.fields.dependencies).toContainEqual({
    target: "homebrew/gtk+3", constraint: "*", usage: "runtime", source: fixture.url, basis: "declared",
  })
  expect(applyChange(target.text, change).state).toBe("changed")
})

test("accepts GitHub repository casing but rejects a manifest for a moved Go module", async () => {
  const alias = identityFixtures["go-case-alias"]
  const name = "github.com/puerkitobio/goquery"
  const target = item({ ecosystem: "go", id: name, name, registry: `go/${name}`, latest_known_version: "v1.14.0" })
  const result = await updateDependencies({ date, catalog: [target] }, replay(alias))
  expect(result.errors).toEqual([])
  expect(result.changes).toMatchObject([{ fields: { dependencies: [
    { target: "go/github.com/andybalholm/cascadia" }, { target: "go/golang.org/x/net" },
  ] } }])
  const moved = identityFixtures["go-moved-module"]
  const old = "github.com/charmbracelet/ssh"
  const movedResult = await updateDependencies({ date, catalog: [
    item({ ecosystem: "go", id: old, name: old, registry: `go/${old}`, latest_known_version: "v0.4.3" }),
  ] }, replay(moved))
  expect(movedResult.changes).toEqual([])
  expect(movedResult.errors).toMatchObject([{ url: moved.url, message: "Manifest does not match the requested Go module" }])
})

test("keeps independent evidence even for the same target, replacing only registry release endpoints", async () => {
  const fixture = fixtures.npm
  const manual: DirectDependency = {
    target: "npm/bufferutil", constraint: "*", usage: "possible", basis: "declared",
    source: "https://registry.npmjs.org/ws/readme", relationship: "fallback",
  }
  const stale = { ...manual, target: "npm/old", source: "https://registry.npmjs.org/ws/8.0.0" }
  const target = item({ ecosystem: "npm", id: "ws", registry: "npm/ws", latest_known_version: fixture.version,
    dependencies: [manual, stale] })
  const [change] = (await updateDependencies({ date, catalog: [target] }, replay(fixture))).changes
  if (change?.op !== "set") throw new Error("Expected dependency change")
  const edges = change.fields.dependencies as DirectDependency[]
  expect(edges).toContainEqual(manual)
  expect(edges.some((edge) => edge.target === stale.target)).toBe(false)
  const generated = edges.find((edge) => edge.target === manual.target && edge.source === fixture.url)
  expect(generated?.constraint).toBe("^4.0.1")
  expect(generated?.relationship).toBeUndefined()
})

test("replaces legacy Cargo API edges only for the refreshed crate", async () => {
  const fixture = fixtures.crates
  const old: DirectDependency = {
    target: "crates/old", constraint: "*", usage: "possible", basis: "declared",
    source: "https://crates.io/api/v1/crates/reqwest/0.9.0/dependencies",
  }
  const other = { ...old, target: "crates/other", source: old.source.replace("reqwest", "other") }
  const target = item({ ecosystem: "crates", id: fixture.name, registry: "crates/reqwest",
    latest_known_version: fixture.version, dependencies: [old, other] })
  const [change] = (await updateDependencies({ date, catalog: [target] }, replay(fixture))).changes
  if (change?.op !== "set") throw new Error("Expected dependency change")
  expect(change.fields.dependencies).not.toContainEqual(old)
  expect(change.fields.dependencies).toContainEqual(other)
})

test("refuses to overwrite Go dependencies from a truncated requirement block", async () => {
  const fixture = fixtures.go
  const target = item({ ecosystem: "go", id: fixture.name, registry: `go/${fixture.name}`,
    latest_known_version: fixture.version, dependencies: [recordedEdge] })
  const body = `module ${fixture.name}\nrequire ( // direct\n  example.com/lib v1.2.3\n`
  const result = await updateDependencies({ date, catalog: [target] }, replay({ ...fixture, body }))
  expect(result.errors).toMatchObject([{ url: fixture.url, message: "Incomplete Go module require block" }])
  expect(result.changes).toEqual([])
})

test("does not record a containing module's requirements as a Go subpackage's dependencies", async () => {
  const name = "golang.org/x/crypto/ssh"
  const target = item({ ecosystem: "go", id: name, name, registry: `go/${name}`, latest_known_version: "v0.61.0" })
  const result = await updateDependencies({ date, catalog: [target] }, {
    now: () => Date.parse("2026-12-09T00:00:00Z"),
    fetch: async (url) => { throw new Error(`Unexpected request ${String(url)}`) },
  })
  expect(result.changes).toEqual([])
  expect(result.errors).toEqual([])
  expect(result.skipped).toEqual([])
  const module = item({ ecosystem: "go", id: "golang.org/x/crypto", registry: "go/golang.org/x/crypto" })
  const coverage = catalogCoverage([module, target])
  expect(coverage.review.subpackages).toEqual([{ key: target.key, module: module.key }])
  expect(coverage.entries).toEqual([
    { key: module.key, commands: ["update versions", "update dependencies"] },
    { key: target.key, commands: ["update versions"] },
  ])
})
