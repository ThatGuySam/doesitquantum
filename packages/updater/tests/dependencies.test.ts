import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields, renderEntry } from "../../../scripts/entry-text"
import type { DirectDependency } from "../../../scripts/product"
import type { Entry } from "../../../scripts/schema"
import { updateDependencies } from "../src/core/commands/dependencies"
import { PACKAGE_ECOSYSTEMS } from "../src/core/map"
import { applyChange } from "../src/core/patch"
import { encodeChanges, type CatalogInput } from "../src/core/types"
import fixtures from "./fixtures/declared-dependencies.json"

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

test.each(PACKAGE_ECOSYSTEMS)("reads %s dependencies for the exact release and preserves observations", async (ecosystem) => {
  const fixture = fixtures[ecosystem]
  const target = item({ ecosystem, id: fixture.name, name: fixture.name, registry: `${ecosystem}/${fixture.name}`,
    latest_known_version: fixture.version, dependencies: [
      recordedEdge, { target: "tool/age", constraint: "*", usage: "runtime", source: fixture.url },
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
  const declared = edges.filter(({ basis }) => basis === "declared")
  expect(declared.length).toBeGreaterThan(0)
  expect(declared.every(({ source }) => source === fixture.url)).toBe(true)
  if (ecosystem === "npm" || ecosystem === "pypi" || ecosystem === "crates") {
    expect(declared.some(({ usage }) => usage === "possible")).toBe(true)
  }
  if (ecosystem === "go") expect(declared.some(({ target }) => target === "go/golang.org/x/sys")).toBe(false)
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
