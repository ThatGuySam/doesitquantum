import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields, renderEntry } from "../../../scripts/entry-text"
import type { DirectDependency } from "../../../scripts/product"
import { updateDependencies } from "../src/core/commands/dependencies"
import { HttpClient } from "../src/core/http"
import { applyChange } from "../src/core/patch"
import { pypiDependencies } from "../src/core/sources/pypi"

const date = "2026-12-29"
const source = "https://pypi.org/pypi/example/1.2.3/json"
const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry

function replay(requires_dist: string[]) {
  return { now: () => Date.parse(date), wait: async () => {}, fetch: async (input: Request | URL | string) => {
    expect(String(input)).toBe(source)
    return Response.json({ info: { name: "example", version: "1.2.3", requires_dist } })
  } }
}

async function read(...rows: string[]) {
  const result = await pypiDependencies(new HttpClient(replay(rows)), "example", "1.2.3")
  if ("error" in result) throw new Error(result.error.message)
  return result.value
}

test("all environment markers qualify usage without evaluating the updater's environment", async () => {
  const markers = [
    'sys_platform == "win32"', "python_version < '3.11'", "python_full_version >= '3.12.2'",
    'platform_system != "Windows"', 'platform_python_implementation != "PyPy"', 'implementation_name == "cpython"',
    "implementation_version < '3.12'", 'platform_machine == "aarch64"', 'os_name == "nt"',
    "extra == 'runtime'", "extra != 'docs'", "extra in 'test'", "extra == 'dev-server'",
    'extra == "tests" or python_version < "3.9"', '(extra == "docs" or extra == "tls") and sys_platform == "linux"',
    'extra == "test" or (extra == "docs" and sys_platform == "linux") or extra == "cli"',
    'platform_version == "and extra == \'test\' and"',
  ]
  for (const marker of markers) {
    const constraint = "[http2]>=1.0; " + marker
    expect(await read("Some_Lib" + constraint)).toEqual([
      { target: "pypi/some-lib", constraint, usage: "possible", source, basis: "declared" },
    ])
  }
})

test("only expressions requiring build extras on every branch get the build phase", async () => {
  const markers = [
    'extra == "test"', "extra=='tests'", 'extra == "testing"', '"docs" == extra', 'extra == "doc"',
    'extra == "DEV"', "extra == 'development'", "extra == 'documentation'", "extra == 'build'",
    '(python_version >= "3.9" and sys_platform != "cygwin") and extra == "test"',
    'extra == "docs" and (python_version < "3.12" or implementation_name == "cpython")',
    '(extra == "test" or extra == "docs") and os_name != "nt"',
    'extra == "test" or extra == "docs" and platform_system != "Darwin"',
  ]
  for (const marker of markers) {
    expect(await read("Helper; " + marker)).toEqual([
      { target: "pypi/helper", constraint: "; " + marker, usage: "possible", phase: "build", source, basis: "declared" },
    ])
  }
})

test("incomplete or unsupported expressions never force a build phase", async () => {
  for (const marker of [
    'extra == "docs" and', 'extra == "docs" or', '(extra == "docs"', 'extra == "docs")',
    'extra == "docs" and python_version == "', 'extra == "docs" and ()', 'extra === "docs"',
    "(".repeat(40) + 'extra == "test"' + ")".repeat(40), 'extra == "dev" and os_name == "' + "x".repeat(4096) + '"',
  ]) {
    const [edge] = await read("helper; " + marker)
    expect(edge?.usage).toBe("possible")
    expect(edge).not.toHaveProperty("phase")
  }
})

test("markers preserve untouched requirements, URL parameters and distinct conditional constraints", async () => {
  const core = { target: "pypi/lib", source, basis: "declared", usage: "runtime" } as const
  const direct = "@ https://example.org/artifacts;variant=one"
  const conditional = direct + ' ; sys_platform == "linux"'
  expect(await read("lib", "Lib", "lib[extra]==2.0", "lib " + direct, "lib " + conditional)).toEqual([
    { ...core, constraint: "*" }, { ...core, constraint: direct },
    { ...core, constraint: conditional, usage: "possible" }, { ...core, constraint: "[extra]==2.0" },
  ])
  const mixed = await read("lib>=1", "lib>=1; extra == 'dev'", "lib>=1; extra == 'cli'")
  expect(mixed).toHaveLength(3)
  expect(mixed.map(({ usage, phase }) => [usage, phase])).toEqual([
    ["runtime", undefined], ["possible", undefined], ["possible", "build"],
  ])
})

test("an inferred PyPI build phase cannot overwrite exact reviewed annotations and refresh is idempotent", async () => {
  const row: DirectDependency = { target: "pypi/helper", constraint: "; extra == 'docs'", phase: "both",
    usage: "runtime", source: "https://pypi.org/pypi/example/1.2.2/json", basis: "declared",
    relationship: "component", scope: "Also used by the documentation preview service." }
  const entry = { ...base, id: "example", name: "Example", ecosystem: "pypi", registry: "pypi/example",
    latest_known_version: "1.2.3", dependencies: [row] }
  const item = { entry, path: entryFile(entry), key: entryKey(entry), text: renderEntry(entry) }
  const deps = replay(["helper" + row.constraint])
  const result = await updateDependencies({ catalog: [item], date }, deps)
  const [change] = result.changes
  if (change?.op !== "set") throw new Error("Expected declaration refresh")
  expect(change.fields.dependencies).toEqual([{ ...row, usage: "possible", source }])
  const applied = applyChange(item.text, change)
  if (applied.state !== "changed" || !applied.entry) throw new Error("Expected a valid updated entry")
  const again = await updateDependencies({ catalog: [{ ...item, entry: applied.entry, text: applied.text }], date }, deps)
  expect(again.changes).toEqual([])
  expect(again.skipped).toEqual([{ key: item.key, reason: "same dependencies" }])
  const conflict = { ...item, entry: { ...entry, dependencies: [row, { ...row, phase: "runtime" as const }] } }
  const blocked = await updateDependencies({ catalog: [conflict], date }, deps)
  expect(blocked.changes).toEqual([])
  expect(blocked.errors[0]?.message).toContain("Conflicting dependency annotations")
})
