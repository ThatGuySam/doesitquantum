import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields, renderEntry } from "../../../scripts/entry-text"
import type { DirectDependency } from "../../../scripts/product"
import { updateDependencies } from "../src/core/commands/dependencies"
import { HttpClient } from "../src/core/http"
import { applyChange } from "../src/core/patch"
import { cratesDependencies, cratesLatest, sparseCrateUrl } from "../src/core/sources/crates"
import { sortedDependencies } from "../src/core/sources/metadata"
import { npmDependencies } from "../src/core/sources/npm"
import { pypiDependencies } from "../src/core/sources/pypi"

const date = "2026-12-29"
const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry

function replay(body: unknown) {
  return { now: () => Date.parse(date), wait: async () => {}, fetch: async () => Response.json(body) }
}

test("identical PyPI requirements collapse once per distinct marker regardless of order", async () => {
  // The FastAPI subset of https://pypi.org/pypi/huggingface-hub/2.8.0/json
  const rows = ["oauth", "testing", "testing", "all", "all", "dev", "dev"].map((extra) => 'fastapi; extra == "' + extra + '"')
  for (const requires_dist of [rows, rows.toReversed()]) {
    const info = { name: "huggingface-hub", version: "2.8.0", requires_dist }
    const result = await pypiDependencies(new HttpClient(replay({ info })), info.name, info.version)
    if ("error" in result) throw new Error(result.error.message)
    expect(result.value).toEqual(["all", "dev", "oauth", "testing"].map((extra) => ({
      target: "pypi/fastapi", usage: "possible", basis: "declared", constraint: '; extra == "' + extra + '"',
      source: "https://pypi.org/pypi/huggingface-hub/2.8.0/json",
      ...(["dev", "testing"].includes(extra) && { phase: "build" }),
    })))
  }
})

test("exact identity includes usage, source, basis, phase, relationship and scope", () => {
  const row = { target: "npm/alias", constraint: "^1", usage: "possible", basis: "declared",
    source: "https://registry.npmjs.org/sample/1.0.0" } as const
  const variants: DirectDependency[] = [
    row, { ...row, usage: "runtime" }, { ...row, phase: "runtime" }, { ...row, phase: "build" },
    { ...row, constraint: "^2" }, { ...row, basis: "inferred" }, { ...row, source: "https://example.org/docs" },
    { ...row, relationship: "context" }, { ...row, scope: "Reviewed transport" },
  ]
  const sorted = sortedDependencies([...variants, ...structuredClone(variants)])
  expect(sorted).toHaveLength(variants.length)
  expect(sorted).toEqual(expect.arrayContaining(variants))
  expect(sortedDependencies(variants.toReversed())).toEqual(sorted)
  expect(sortedDependencies(sorted)).toEqual(sorted)
})

test("two npm aliases for the same release can differ in usage", async () => {
  const constraint = "npm:alias@1.0.0"
  const body = { name: "sample", version: "1.0.0", dependencies: { core: constraint },
    optionalDependencies: { secondary: constraint, fallback: constraint } }
  const result = await npmDependencies(new HttpClient(replay(body)), body.name, body.version)
  if ("error" in result) throw new Error(result.error.message)
  expect(result.value).toEqual(["runtime", "possible"].map((usage) => ({
    target: "npm/alias", constraint, usage, source: "https://registry.npmjs.org/sample/1.0.0", basis: "declared",
  })))
})

const manifest = (deps: unknown[]) => ({ name: "fixture", vers: "1.0.0", deps, yanked: false })
const source = sparseCrateUrl("fixture")
const normal = { name: "example", req: "^1.0", target: null, kind: "normal", optional: false }
const dev = { ...normal, kind: "dev", features: ["dev"] }
const edge = { target: "crates/example", constraint: normal.req, source, basis: "declared" } as const
const required = { ...edge, usage: "runtime", phase: "runtime" } as const
const possible = { ...edge, usage: "possible", phase: "runtime" } as const
const build = { ...edge, usage: "possible", phase: "build" } as const

async function cargo(deps: unknown[]) {
  const body = manifest(deps)
  const release = await cratesLatest(new HttpClient(replay(body)), body.name, true)
  const result = await cratesDependencies(new HttpClient(replay(body)), body.name, body.vers)
  if ("error" in result) throw new Error(result.error.message)
  expect(release).toMatchObject({ value: { dependencies: result.value } })
  return result.value
}

test("Cargo keeps a required runtime dependency separate from its development declaration", async () => {
  for (const deps of [[normal, dev], [dev, normal, dev], [normal, { ...dev, kind: "build" }]]) {
    expect(await cargo(deps)).toEqual([required, build])
  }
})

test("platform selection never becomes a required dependency or part of the version range", async () => {
  const unix = { ...normal, target: "cfg(unix)" }
  const windows = { ...dev, target: "x86_64-pc-windows-msvc" }
  expect(await cargo([unix, normal])).toEqual([required, possible])
  expect(await cargo([unix, windows])).toEqual([build, possible])
  expect(await cargo([unix, { ...dev, target: unix.target }, windows])).toEqual([build, possible])
  expect(await cargo([unix, { ...normal, target: windows.target }, windows, { ...dev, target: unix.target }]))
    .toEqual([{ ...possible, phase: "both" }])
  expect(await cargo([{ ...normal, optional: true }, windows])).toEqual([build, possible])
})

test("feature lists under the same selector do not multiply rows", async () => {
  const row = { ...normal, target: "cfg(unix)", features: ["net", "time"] }
  const second = { ...row, features: ["net", "net"] }
  expect(await cargo([row, second])).toEqual([possible])
  expect(await cargo([row, { ...second, kind: "dev" }])).toEqual([{ ...possible, phase: "both" }])
})

test.each(["", false, 42])("invalid Cargo target %j is rejected before it can imply required use", async (target) => {
  const body = manifest([{ ...normal, target }])
  const result = await cratesDependencies(new HttpClient(replay(body)), body.name, body.vers)
  expect(result).toMatchObject({ error: { message: "Invalid Cargo target selector" } })
})

function item(dependencies: DirectDependency[]) {
  const entry = { ...base, id: "fixture", ecosystem: "crates" as const, registry: "crates/fixture",
    latest_known_version: "1.0.0", dependencies }
  return { entry, text: renderEntry(entry), path: entryFile(entry), key: entryKey(entry) }
}

test("refreshing a split Cargo declaration applies a review only to the matching usage and phase", async () => {
  const annotated = { ...required, scope: "Transport adapter", relationship: "component" as const }
  const before = item([annotated])
  const result = await updateDependencies({ date, catalog: [before] }, replay(manifest([dev, normal])))
  expect(result.errors).toEqual([])
  const change = result.changes[0]
  if (change?.op !== "set") throw new Error("Expected an update")
  expect(change.fields.dependencies).toEqual([annotated, build])
  const applied = applyChange(before.text, change)
  if (applied.state !== "changed" || !applied.entry) throw new Error("Expected an applicable update")
  const again = await updateDependencies({ date, catalog: [{ ...before, text: applied.text, entry: applied.entry }] },
    replay(manifest([normal, dev])))
  expect(again.errors).toEqual([])
  expect(again.changes).toEqual([])
  expect(again.skipped).toEqual([{ key: before.key, reason: "same dependencies" }])
})

test("a review of a previously merged Cargo declaration cannot be assigned to a new phase by guesswork", async () => {
  const previous = item([{ ...required, phase: "both", scope: "Reviewed transport" }])
  const result = await updateDependencies({ date, catalog: [previous] }, replay(manifest([normal, dev])))
  expect(result.changes).toEqual([])
  expect(result.errors[0]?.message).toContain("Conflicting dependency annotations")
})
