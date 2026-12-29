import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields } from "../../../scripts/entry-text"
import { updateVersions } from "../src/core/commands/versions"
import { HttpClient } from "../src/core/http"
import { goLatest, goModuleUrl } from "../src/core/sources/go"
import type { CatalogInput } from "../src/core/types"

const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry
const date = "2026-12-28"
const older = "v0.0.0-20260909141634-111122223333"
const current = "v0.0.0-20261221170044-abcdef123456"
const time = "2026-12-21T17:00:44Z"
const name = "example.org/tools"
const hash = "abcdef123456" + "0".repeat(28)
const origin = { VCS: "git", URL: "https://example.org/tools", Hash: hash }
const message = { Version: current, Time: time, Origin: origin }

function item(version: string | null, id = name, checked = "2026-12-01"): CatalogInput {
  const entry = { ...base, id, name: id, ecosystem: "go", registry: "go/" + id,
    latest_known_version: version, latest_known_version_source: goModuleUrl(id) + "/@latest",
    latest_known_version_checked: checked }
  return { key: entryKey(entry), path: entryFile(entry), entry, text: "" }
}

// Synthetic proxy responses. No live lookups or requests outside the two expected fixture URLs.
function proxy(row: Record<string, unknown> = message, id = name, manifest: string | null = "module " + id + "\n") {
  const root = goModuleUrl(id)
  const latest = root + "/@latest"
  const mod = root + "/@v/" + encodeURIComponent(String(row.Version)) + ".mod"
  const requests: string[] = []
  const deps = {
    now: () => Date.parse(date), wait: async () => {},
    fetch: async (input: Request | URL | string) => {
      const url = String(input)
      requests.push(url)
      if (url === latest) return Response.json(row)
      if (url === mod && manifest !== null) return new Response(manifest)
      return new Response(null, { status: 404 })
    },
  }
  return { deps, requests, latest, mod }
}

test("updates only an already tracked untagged Go series with matching metadata and module evidence", async () => {
  const { deps, requests, latest, mod } = proxy()
  const target = item(older)
  const result = await updateVersions({ catalog: [target], date }, deps)
  expect(result.errors).toEqual([])
  expect(result.changes).toMatchObject([{
    op: "set", key: target.key, method: "go-proxy-latest",
    expect: { latest_known_version: older, registry: "go/" + name },
    fields: { latest_known_version: current, latest_known_version_source: latest, latest_known_version_checked: date },
    evidence: [{ url: latest }, { url: mod }],
  }])
  expect(requests).toEqual([latest, mod])
  expect(result.changes[0]?.evidence.every((e) => e.sha256?.length === 64)).toBe(true)
})

test("an unchanged revision refreshes only a stale check and never overwrites a newer check", async () => {
  for (const checked of ["2026-11-01", "2026-12-01", "2026-12-29"]) {
    const { deps, requests } = proxy()
    const result = await updateVersions({ catalog: [item(current, name, checked)], date }, deps)
    if (checked === "2026-11-01") {
      expect(result.changes).toMatchObject([{ fields: { latest_known_version_checked: date } }])
      expect(result.changes[0]).not.toHaveProperty("changelog")
    } else {
      expect(result.changes).toEqual([])
      expect(result.skipped[0]?.reason).toBe(checked > date ? "newer version check already recorded" : "same version")
    }
    expect(requests.length).toBe(checked > date ? 0 : 2)
  }
})

test("untagged revisions stay out of discovery and cannot replace tagged or missing versions", async () => {
  for (const prior of [null, "0.0.0", "v0.0.0", "v1.0.0", "v1.1.0+incompatible", "v0.0.0-rc.1"]) {
    const { deps, requests, latest } = proxy()
    const result = await updateVersions({ catalog: [item(prior)], date }, deps)
    expect(result.changes).toEqual([])
    expect(result.skipped[0]?.reason).toBe("prerelease")
    expect(requests).toEqual([latest])
  }
  const { deps, requests, latest } = proxy()
  expect(await goLatest(new HttpClient(deps), name, true)).toMatchObject({ value: { skipped: "prerelease" } })
  expect(requests).toEqual([latest])
})

test("rejects older timestamps, equal-time revision conflicts, reused hashes and tag switches", async () => {
  for (const [prior, next, reason] of [
    ["v0.0.0-20261222170044-111122223333", current, "downgrade"],
    ["v0.0.0-20261221170044-111122223333", current, "incomparable version"],
    ["v0.0.0-20261220170044-abcdef123456", current, "incomparable version"],
    [older, "v1.2.3", "incomparable version"],
  ] as const) {
    const result = await updateVersions({ catalog: [item(prior)], date }, proxy({ ...message, Version: next }).deps)
    expect(result.changes).toEqual([])
    expect(result.skipped[0]?.reason).toBe(reason)
  }
})

test("invalid untagged bases, dates, major changes and prereleases never become candidates", async () => {
  for (const Version of [
    current.replace("v0.", "v2."), current.replace("v0.", "v00."), current.replace("v0.0.0", "v0.1.0"),
    current.replace("20261221", "20260229"), current.replace("170044", "250044"),
    current.slice(0, -1), current + "f", current + "+incompatible", current.replace("abcdef", "ABCDEF"),
    current.replace("abcdef123456", "000000000000"),
    "v0.1.1-0.20261221170044-abcdef123456", "v0.0.0-rc.1.0.20261221170044-abcdef123456", "v0.2.0-beta.2",
  ]) {
    const { deps, requests, latest } = proxy({ ...message, Version })
    const result = await updateVersions({ catalog: [item(older)], date }, deps)
    expect(result.changes).toEqual([])
    expect(requests).toEqual([latest])
  }
})

test("major-version module paths can only continue their own untagged series", async () => {
  const prior = older.replace("v0.", "v2.")
  const Version = current.replace("v0.", "v2.")
  for (const id of [name + "/v2", "gopkg.in/tools.v2", name, name + "/v3"]) {
    const result = await updateVersions({ catalog: [item(prior, id)], date }, proxy({ ...message, Version }, id).deps)
    expect(result.changes.length).toBe(id.endsWith("v2") ? 1 : 0)
  }
})

test("missing or inconsistent proxy provenance cannot refresh even a stale check", async () => {
  for (const fields of [
    { Time: undefined }, { Time: "2026-12-21T17:00:43Z" }, { Origin: undefined },
    { Time: "2026-12-29T17:00:44Z", Version: current.replace("20261221", "20261229") },
    { Origin: { ...origin, VCS: "svn" } }, { Origin: { ...origin, URL: null } },
    { Origin: { ...origin, Hash: hash.slice(0, 12) } }, { Origin: { ...origin, Hash: "0".repeat(40) } },
    { Origin: { ...origin, Ref: "refs/tags/v0.0.0-rc.1" } },
  ]) {
    const { deps, requests, latest } = proxy({ ...message, ...fields })
    const result = await updateVersions({ catalog: [item(current, name, "2026-10-01")], date }, deps)
    expect(result.changes).toEqual([])
    expect(result.errors).toMatchObject([{ url: latest, status: 200 }])
    expect(requests).toEqual([latest])
  }
})

test("ordinary stable and incompatible tags retain their existing manifest checks", async () => {
  const Version = "v2.0.1+incompatible"
  const { deps, requests, latest, mod } = proxy({ Version })
  const result = await updateVersions({ catalog: [item("v2.0.0+incompatible")], date }, deps)
  expect(result.changes).toMatchObject([{ fields: { latest_known_version: Version } }])
  expect(requests).toEqual([latest, mod])
})

test("a renamed, missing or ambiguous module cannot supply an untagged revision", async () => {
  for (const manifest of [null, "module example.org/successor\n", "module example.org/tools\nmodule example.org/other\n"]) {
    const { deps, requests, latest, mod } = proxy(message, name, manifest)
    const result = await updateVersions({ catalog: [item(older)], date }, deps)
    expect(result.changes).toEqual([])
    expect(result.errors).toMatchObject([{ url: mod }])
    expect(requests).toEqual([latest, mod])
  }
})
