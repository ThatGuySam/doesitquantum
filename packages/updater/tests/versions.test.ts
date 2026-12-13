import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields } from "../../../scripts/entry-text"
import { updateVersions } from "../src/core/commands/versions"
import { PACKAGE_ECOSYSTEMS, type PackageEcosystem } from "../src/core/map"
import { encodeChanges, type CatalogInput } from "../src/core/types"
import entries from "./fixtures/registry-versions.json"
import manifests from "./fixtures/declared-dependencies.json"
import qa from "./fixtures/qa-releases.json"

const goManifest = Object.values(manifests).find(({ url }) => url.includes("/!proton!mail/go-crypto/"))!

const date = "2026-12-09"
const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry
const versions = { npm: "1.22.0", crates: "1.0.19", pypi: "0.29.0", rubygems: "3.2.9", go: "v1.5.2" }

function item(ecosystem: PackageEcosystem, id: string, version: string, checked = date): CatalogInput {
  const entry = { ...base, id, ecosystem, latest_known_version: version, name: id,
    latest_known_version_checked: checked, registry: `${ecosystem}/${id}` }
  return { entry, key: entryKey(entry), path: entryFile(entry), text: "" }
}

test.each(PACKAGE_ECOSYSTEMS)("checks %s with recorded stable and prerelease metadata", async (ecosystem) => {
  const recorded = entries[ecosystem]
  const preview = entries[`${ecosystem}-preview`]
  const version = versions[ecosystem]
  const target = item(ecosystem, recorded.name, "0.0.0")
  let now = Date.parse(recorded.retrieved_at)
  const deps = {
    now: () => now,
    wait: async (ms: number) => { now += ms },
    fetch: async (url: URL | Request | string) => {
      if (ecosystem === "go" && String(url) === goManifest.url) {
        now = Date.parse(recorded.retrieved_at)
        return new Response(goManifest.body)
      }
      expect(String(url)).toBe(recorded.url)
      now = Date.parse(recorded.retrieved_at)
      return new Response(recorded.body)
    },
  }
  const first = await updateVersions({ catalog: [target], date }, deps)
  expect(first.changes).toMatchObject([{
    key: target.key, op: "set", expect: { latest_known_version: "0.0.0" },
    fields: { latest_known_version: version, latest_known_version_source: recorded.url },
    evidence: [{ url: recorded.url, retrieved_at: recorded.retrieved_at },
      ...(ecosystem === "go" ? [{ url: goManifest.url, retrieved_at: recorded.retrieved_at }] : [])],
  }])
  expect(first.changes[0]?.evidence[0]?.sha256).toMatch(/^[a-f0-9]{64}$/)
  expect(encodeChanges((await updateVersions({ catalog: [target], date }, deps)).changes)).toBe(encodeChanges(first.changes))
  const same = await updateVersions({ catalog: [item(ecosystem, recorded.name, version, "2026-11-09")], date }, deps)
  expect(same.skipped.map(({ reason }) => reason)).toEqual(["same version"])
  const stale = await updateVersions({ catalog: [item(ecosystem, recorded.name, version, "2026-11-08")], date }, deps)
  expect(stale.changes).toMatchObject([{ op: "set", fields: { latest_known_version_checked: date } }])
  expect(stale.changes[0]).not.toHaveProperty("changelog")
  const downgrade = await updateVersions({ catalog: [item(ecosystem, recorded.name, "99999.0.0")], date }, deps)
  expect(downgrade.skipped.map(({ reason }) => reason)).toEqual(["downgrade"])
  const unstable = await updateVersions({ catalog: [item(ecosystem, preview.name, "0.0.0")], date }, {
    now: () => Date.parse(preview.retrieved_at), fetch: async () => new Response(preview.body),
  })
  expect(unstable.changes).toEqual([])
  expect(unstable.skipped.map(({ reason }) => reason)).toEqual(["prerelease"])
})

test.each(PACKAGE_ECOSYSTEMS)("retries a %s rate limit and respects Retry-After", async (ecosystem) => {
  const recorded = entries[ecosystem]
  let now = Date.parse(recorded.retrieved_at)
  let attempts = 0
  const delays: number[] = []
  const result = await updateVersions({ catalog: [item(ecosystem, recorded.name, "0.0.0")], date }, {
    now: () => now,
    wait: async (ms) => { delays.push(ms); now += ms },
    fetch: async (url, init) => {
      expect(new Headers(init?.headers).get("User-Agent")).toContain("DoesItQuantum-updater/1.0")
      if (ecosystem === "go" && String(url) === goManifest.url) return new Response(goManifest.body)
      attempts++
      return attempts === 1 ? new Response(null, { status: 429, headers: { "Retry-After": "2" } }) : new Response(recorded.body)
    },
  })
  expect(delays).toEqual(ecosystem === "go" ? [2000, 100] : [2000])
  expect(attempts).toBe(2)
  expect(result.changes).toHaveLength(1)
  expect(result.errors).toEqual([])
})

test("stops requesting a failed host while the other registries produce changes", async () => {
  const catalog = PACKAGE_ECOSYSTEMS.filter((ecosystem) => ecosystem !== "rubygems")
    .map((ecosystem) => item(ecosystem, entries[ecosystem].name, "0.0.0"))
  for (let index = 0; index < 7; index++) catalog.push(item("rubygems", `test-gem-${index}`, "0.0.0"))
  let attempts = 0
  let now = Date.parse(entries.rubygems.retrieved_at)
  const result = await updateVersions({ catalog, date }, {
    now: () => now,
    wait: async (ms) => { now += ms },
    fetch: async (url) => {
      if (String(url).startsWith("https://rubygems.org/")) {
        attempts++
        throw new Error("Host unreachable")
      }
      const fixture = [...Object.values(entries), goManifest].find((entry) => entry.url === String(url))
      if (!fixture) throw new Error(`Unexpected fixture URL ${String(url)}`)
      return new Response(fixture.body)
    },
  })
  expect(result.changes).toHaveLength(4)
  expect(result.errors).toHaveLength(7)
  expect(result.errors.slice(-2).every(({ message }) => message.includes("circuit open"))).toBe(true)
  expect(attempts).toBe(15)
})

test("resumes a limited version run after its catalog key cursor", async () => {
  const catalog = PACKAGE_ECOSYSTEMS.map((ecosystem) => item(ecosystem, entries[ecosystem].name, "0.0.0"))
  const deps = {
    now: () => Date.parse(entries.go.retrieved_at),
    fetch: async (url: URL | Request | string) => {
      const fixture = [...Object.values(entries), goManifest].find((entry) => entry.url === String(url))
      if (!fixture) throw new Error(`Unexpected fixture URL ${String(url)}`)
      return new Response(fixture.body)
    },
  }
  const first = await updateVersions({ catalog, date, limit: 3 }, deps)
  expect(first.changes).toHaveLength(3)
  expect(first.cursor).toBe("npm/axios")
  const next = await updateVersions({ catalog, date, limit: 3, cursor: first.cursor ?? undefined }, deps)
  expect(next.changes).toHaveLength(2)
  expect(next.cursor).toBeNull()
  expect([...first.changes, ...next.changes].map(({ key }) => key)).toEqual(catalog.map(({ key }) => key).sort())
})

test("skips absent registry versions and can still read a scoped npm coordinate on the same host", async () => {
  const { url, body, retrieved_at } = qa.scoped
  const scoped = JSON.parse(body)
  const missing = Array.from({ length: 6 }, (_, index) => item("npm", `@sample/missing-${index}`, "0.0.0"))
  const result = await updateVersions({ catalog: [...missing, item("npm", scoped.name, "0.0.0")], date }, {
    now: () => Date.parse(retrieved_at),
    wait: async () => {},
    fetch: async (request) => String(request) === url ? new Response(body) : new Response(null, { status: 404 }),
  })
  expect(result.skipped).toEqual(missing.map(({ key }) => ({ key, reason: "HTTP 404" })))
  expect(result.changes).toMatchObject([{ key: `npm/${scoped.name}`, fields: { latest_known_version: scoped.version } }])
})

test("rejects @latest when the versioned Go manifest declares a successor module", async () => {
  const { name, url, body, manifest, mod, retrieved_at } = qa["renamed-go"]
  const result = await updateVersions({ catalog: [item("go", name, "v0.4.1")], date }, {
    now: () => Date.parse(retrieved_at),
    wait: async () => {},
    fetch: async (request) => {
      if (String(request) === url) return new Response(body)
      expect(String(request)).toBe(manifest)
      return new Response(mod)
    },
  })
  expect(result.changes).toEqual([])
  expect(result.errors).toMatchObject([{ url: manifest, message: "Manifest does not match the requested Go module" }])
})

test("bounds large PyPI project histories while preserving release validation", async () => {
  const fixture = entries.pypi
  const catalog = [item("pypi", fixture.name, "0.0.0")]
  const run = (length: number) => updateVersions({ date, catalog }, {
    now: () => Date.parse(fixture.retrieved_at),
    fetch: async () => new Response(fixture.body.padEnd(length)),
  })
  const valid = await run(4_000_001)
  expect(valid.errors).toEqual([])
  expect(valid.changes[0]).toMatchObject({ fields: { latest_known_version: versions.pypi } })
  const oversized = await run(16_000_001)
  expect(oversized.errors[0]?.message).toContain("exceeds 16000000 bytes")
  expect(oversized.changes).toEqual([])
})

test("reads a verified Go subpackage release from its containing module only", async () => {
  const latest = "https://proxy.golang.org/golang.org/x/crypto/@latest"
  const manifest = "https://proxy.golang.org/golang.org/x/crypto/@v/v0.61.0.mod"
  const target = item("go", "golang.org/x/crypto/ssh", "v0.60.0")
  const run = (catalog: CatalogInput[], mod: string, requested: string[]) => updateVersions({ catalog, date }, {
    now: () => Date.parse("2026-12-09T00:00:00Z"),
    wait: async () => {},
    fetch: async (request) => {
      requested.push(String(request))
      if (String(request) === latest) return new Response(JSON.stringify({ Version: "v0.61.0", Time: "2026-12-08T00:00:00Z" }))
      if (String(request) === manifest) return new Response(mod)
      return new Response(null, { status: 404 })
    },
  })
  const requested: string[] = []
  const result = await run([target], "module golang.org/x/crypto\n\ngo 1.24.0\n", requested)
  expect(requested).toEqual([latest, manifest])
  expect(result.errors).toEqual([])
  expect(result.changes).toMatchObject([{ key: target.key,
    fields: { latest_known_version: "v0.61.0", latest_known_version_source: latest },
    evidence: [{ url: latest }, { url: manifest }] }])
  // The parent manifest must still declare exactly the mapped module.
  const wrong = await run([target], "module golang.org/x/crypto/ssh\n", [])
  expect(wrong.changes).toEqual([])
  expect(wrong.errors).toMatchObject([{ url: manifest, message: "Manifest does not match the requested Go module" }])
  // Unlisted sibling packages are not rewritten to the parent module.
  const sibling = item("go", "golang.org/x/crypto/acme", "v0.60.0")
  const siblingRequests: string[] = []
  const unlisted = await run([sibling], "", siblingRequests)
  expect(siblingRequests).toEqual(["https://proxy.golang.org/golang.org/x/crypto/acme/@latest"])
  expect(unlisted.changes).toEqual([])
  expect(unlisted.skipped).toEqual([{ key: sibling.key, reason: "HTTP 404" }])
})
