import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields } from "../../../scripts/entry-text"
import { catalogCoverage } from "../src/core/commands/coverage"
import { updateDependencies } from "../src/core/commands/dependencies"
import { updateVersions, versionTarget } from "../src/core/commands/versions"
import { packageCoordinate } from "../src/core/map"
import type { CatalogInput } from "../src/core/types"
import fixtures from "./fixtures/cited-versions.json"

const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry
const date = "2026-12-29"
const { url, body } = fixtures.go

function item(id: string, version = "1.27.4", checked = date): CatalogInput {
  const entry = { ...base, id, ecosystem: "go", registry: `go/${id}`, latest_known_version: version,
    latest_known_version_source: url, latest_known_version_checked: checked }
  return { entry, key: entryKey(entry), path: entryFile(entry), text: "" }
}

function replay(payload: unknown = body) {
  const requests: string[] = []
  const deps = {
    now: () => Date.parse(date), wait: async () => {},
    fetch: async (input: Request | URL | string) => {
      requests.push(String(input))
      return Response.json(payload)
    },
  }
  return { requests, deps }
}

test("Go standard packages share the runtime release list and never request module manifests", async () => {
  const catalog = ["net/http", "crypto/tls", "crypto/x509", "crypto/mlkem", "crypto/mldsa"].map(id => item(id))
  const before = structuredClone(catalog)
  const coverage = catalogCoverage(catalog, { date })
  expect(coverage.commands).toMatchObject({ "update versions": 5, "update dependencies": 0 })
  expect(catalog.every(({ entry }) => packageCoordinate(entry) === null)).toBe(true)
  const { requests, deps } = replay(body.toReversed())
  const dependencies = await updateDependencies({ catalog, date }, deps)
  expect(dependencies).toMatchObject({ changes: [], skipped: [], errors: [], sources_succeeded: 0 })
  expect(requests).toEqual([])
  const runtime = { ...base, id: "go", ecosystem: "runtime", registry: undefined, latest_known_version: "1.27.4",
    latest_known_version_checked: date, latest_known_version_source: url }
  const result = await updateVersions({ catalog: [...catalog, { entry: runtime, path: entryFile(runtime),
    key: entryKey(runtime), text: "" }], date }, deps)
  expect(requests).toEqual([url])
  expect(result.errors).toEqual([])
  expect(result.changes).toHaveLength(6)
  for (const change of result.changes) {
    if (change.op !== "set") throw new Error("Expected only version metadata")
    expect(change.method).toBe("go-cited-release")
    expect(change.fields).toEqual({ latest_known_version: "1.27.5", latest_known_version_source: url, latest_known_version_checked: date })
    expect(change.evidence).toMatchObject([{ url }])
    if (change.key === "go/net/http") expect(change.expect).toMatchObject({ registry: change.key, latest_known_version_source: url })
  }
  expect(catalog).toEqual(before)
})

test("a Go citation alone cannot turn an arbitrary package into a standard package", () => {
  const { entry } = item("net/http")
  expect(versionTarget(item("other/path").entry)).toBeNull()
  expect(versionTarget({ ...entry, registry: undefined })).toBeNull()
  expect(versionTarget({ ...entry, registry: "go/crypto/tls" })).toBeNull()
  expect(versionTarget({ ...entry, latest_known_version_source: url + "&include=all" })).toBeNull()
  expect(versionTarget({ ...entry, latest_known_version_source: null })).toBeNull()
  expect(versionTarget(item("example.org/project").entry)).toEqual({ kind: "registry", ecosystem: "go", name: "example.org/project" })
})

test("standard releases ignore malformed labels, previews and module pseudo-versions", async () => {
  const junk = [
    { version: "go1.28rc1", stable: true }, { version: "go1.28.0", stable: false },
    { version: "go1.28.0", stable: "true" }, { version: "99.0.0", stable: true },
    { version: "go1.030.0", stable: true }, { version: "v0.0.0-20261208010101-112233445566", stable: true },
  ]
  const catalog = [item("net/http")]
  const { deps } = replay([...junk, { version: "go1.27.10", stable: true }, ...body])
  expect((await updateVersions({ catalog, date }, deps)).changes).toMatchObject([{ fields: { latest_known_version: "1.27.10" } }])
  const empty = await updateVersions({ catalog, date }, replay(junk).deps)
  expect(empty.changes).toEqual([])
  expect(empty.skipped[0]?.reason).toBe("no stable release")
})

test("standard release checks respect newer checks, stale dates, downgrades and pseudo-version guards", async () => {
  const { requests, deps } = replay()
  const future = await updateVersions({ catalog: [item("net/http", "1.27.4", "2026-12-30")], date }, deps)
  expect(future.skipped[0]?.reason).toBe("newer version check already recorded")
  expect(requests).toEqual([])
  const catalog = [item("crypto/tls", "1.27.5", "2026-10-01"), item("crypto/x509", "1.28.1"),
    item("crypto/mlkem", "1.27.5"), item("net/http", "v0.0.0-20261208010101-112233445566")]
  const result = await updateVersions({ catalog, date, options: { ecosystem: "go" } }, deps)
  expect(requests).toEqual([url])
  expect(result.changes).toMatchObject([{ key: "go/crypto/tls", fields: { latest_known_version_checked: date } }])
  expect(result.changes[0]).not.toHaveProperty("changelog")
  expect(result.skipped.map(s => s.reason)).toEqual(["same version", "downgrade", "incomparable version"])
})

test("one malformed Go release feed reports one error and cannot advance a version", async () => {
  const { requests, deps } = replay({ unexpected: [] })
  const result = await updateVersions({ catalog: [item("crypto/tls"), item("net/http")], date }, deps)
  expect(requests).toEqual([url])
  expect(result.errors).toHaveLength(1)
  expect(result.errors[0]?.url).toBe(url)
  expect(result.changes).toEqual([])
  expect(result.sources_succeeded).toBe(0)
})
