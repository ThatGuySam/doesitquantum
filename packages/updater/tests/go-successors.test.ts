import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields } from "../../../scripts/entry-text"
import { updateVersions } from "../src/core/commands/versions"
import { HttpClient } from "../src/core/http"
import { goLatest, goModuleUrl } from "../src/core/sources/go"
import type { CatalogInput } from "../src/core/types"

const date = "2026-12-13"
const MISMATCH = "Manifest does not match the requested Go module"
const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry

interface Rename { name: string; successor: string; latest: string; legacy: string; own: string[]; renamed: string[]; scanned: string[] }

// The @latest version and successor of each module are recorded facts. The version lists are synthetic.
const renames = {
  metrics: { name: "github.com/armon/go-metrics", successor: "github.com/hashicorp/go-metrics", latest: "v0.7.0", legacy: "v0.4.1",
    own: ["v0.3.10", "v0.4.0", "v0.4.1"], renamed: ["v0.5.0", "v0.5.4", "v0.6.0-rc.1", "v0.7.0"], scanned: ["v0.5.4", "v0.5.0", "v0.4.1"] },
  ssh: { name: "github.com/charmbracelet/ssh", successor: "charm.land/ssh", latest: "v0.4.3", legacy: "v0.1.0",
    own: ["v0.1.0"], renamed: ["v0.4.0", "v0.4.2", "v0.4.3"], scanned: ["v0.4.2", "v0.4.0", "v0.1.0"] },
  gnostic: { name: "github.com/googleapis/gnostic", successor: "github.com/google/gnostic", latest: "v0.7.1", legacy: "v0.5.5",
    own: ["v0.5.4", "v0.5.5"], renamed: ["v0.6.9", "v0.7.0", "v0.7.1"], scanned: ["v0.7.0", "v0.6.9", "v0.5.5"] },
  mergo: { name: "github.com/imdario/mergo", successor: "dario.cat/mergo", latest: "v1.0.2", legacy: "v0.3.16",
    own: ["v0.3.9", "v0.3.16"], renamed: ["v1.0.0", "v1.0.1", "v1.0.2"], scanned: ["v1.0.1", "v1.0.0", "v0.3.16"] },
} satisfies Record<string, Rename>

const renamedMessage = ({ name, successor, latest, legacy }: Rename) =>
  `${MISMATCH}: @latest ${latest} declares ${successor}; the newest stable release below @latest declaring ${name} is ${legacy}; review the rename before changing the catalog`

function item(id: string, version: string, checked = date): CatalogInput {
  const entry = { ...base, id, name: id, ecosystem: "go" as const, latest_known_version: version,
    latest_known_version_checked: checked, registry: `go/${id}` }
  return { entry, key: entryKey(entry), path: entryFile(entry), text: "" }
}

function proxy(rename: Rename, status: Record<string, number> = {}, successor = rename.successor) {
  const root = goModuleUrl(rename.name)
  const mod = (version: string) => `${root}/@v/${version}.mod`
  const latest = `${root}/@latest`
  const list = `${root}/@v/list`
  const bodies = new Map<string, string>([
    [latest, JSON.stringify({ Version: rename.latest, Time: "2026-09-16T14:13:16Z" })],
    [list, `${[...rename.renamed, ...rename.own].join("\n")}\n`],
    ...rename.own.map((version) => [mod(version), `module ${rename.name}\n\ngo 1.21\n`] as const),
    ...rename.renamed.map((version) => [mod(version), `module ${successor}\n\ngo 1.25.0\n`] as const),
  ])
  const requests: string[] = []
  const deps = {
    now: () => Date.parse(`${date}T00:00:00Z`),
    wait: async () => {},
    fetch: async (request: URL | Request | string) => {
      const url = String(request)
      requests.push(url)
      const body = status[url] === undefined ? bodies.get(url) : undefined
      return body === undefined ? new Response(null, { status: status[url] ?? 404 }) : new Response(body)
    },
  }
  return { latest, list, mod, requests, deps }
}

test.each(Object.values(renames).map((rename): [string, Rename] => [rename.name, rename]))(
  "names the newest release still published as %s inside the identity error", async (_name, rename) => {
    const { latest, list, mod, requests, deps } = proxy(rename)
    const result = await goLatest(new HttpClient(deps), rename.name)
    // The legacy release is reported, never returned as a value, so no caller can record or refresh it.
    expect(result).toEqual({ error: { host: "proxy.golang.org", url: mod(rename.latest), status: 200, message: renamedMessage(rename) } })
    // Every request stays on the legacy path. The successor's own proxy path is never read.
    expect(requests).toEqual([latest, mod(rename.latest), list, ...rename.scanned.map(mod)])
  })

test.each([
  ["same version", renames.metrics, renames.metrics.legacy, date],
  ["same version with a stale check date", renames.metrics, renames.metrics.legacy, "2026-11-01"],
  ["the successor's version recorded under the old path", renames.ssh, renames.ssh.latest, date],
  ["an older legacy version", renames.gnostic, "v0.5.4", date],
] as [string, Rename, string, string][])("keeps a resolved rename in errors for %s and changes nothing", async (_case, rename, version, checked) => {
  const target = item(rename.name, version, checked)
  const { mod, deps } = proxy(rename)
  const result = await updateVersions({ catalog: [target], date }, deps)
  // An error entry is what the daily runner counts as a warning, so versions coverage stays partial.
  expect(result.errors).toMatchObject([{ url: mod(rename.latest), status: 200, message: renamedMessage(rename) }])
  expect(result.changes).toEqual([])
  expect(result.skipped).toEqual([])
  expect(result.sources_succeeded).toBe(0)
})

test("keeps the strict identity error when the legacy lookup cannot be completed", async () => {
  const rename = renames.metrics
  const root = goModuleUrl(rename.name)
  for (const broken of [`${root}/@v/list`, `${root}/@v/v0.5.0.mod`]) {
    const { mod, deps } = proxy(rename, { [broken]: 410 })
    const result = await updateVersions({ catalog: [item(rename.name, "v0.4.0")], date }, deps)
    expect(result.changes).toEqual([])
    expect(result.skipped).toEqual([])
    expect(result.errors).toMatchObject([{ url: mod(rename.latest), status: 200, message: MISMATCH }])
  }
})

test("does not look up legacy releases for discovery or an unusable successor path", async () => {
  const rename = renames.mergo
  const discovery = proxy(rename)
  expect(await goLatest(new HttpClient(discovery.deps), rename.name, true)).toMatchObject({ error: { message: MISMATCH } })
  expect(discovery.requests).toEqual([discovery.latest, discovery.mod(rename.latest)])
  const unusable = proxy(rename, {}, '"not a module"')
  expect(await goLatest(new HttpClient(unusable.deps), rename.name)).toMatchObject({ error: { message: MISMATCH } })
  expect(unusable.requests).toEqual([unusable.latest, unusable.mod(rename.latest)])
})

test("ignores prereleases and releases above the rejected @latest", async () => {
  const none = { ...renames.metrics, own: [] }
  const empty = proxy(none)
  expect(await goLatest(new HttpClient(empty.deps), none.name)).toMatchObject({ error: { url: empty.mod(none.latest),
    message: `${MISMATCH}: @latest v0.7.0 declares ${none.successor} and none of the 2 stable releases checked below it declares ${none.name}` } })
  const above = { ...renames.mergo, own: [...renames.mergo.own, "v1.1.0", "v1.0.2-rc.1"] }
  const { mod, requests, deps } = proxy(above)
  expect(await goLatest(new HttpClient(deps), above.name)).toMatchObject({ error: { message: renamedMessage(above) } })
  expect(requests).not.toContain(mod("v1.1.0"))
  expect(requests).not.toContain(mod("v1.0.2-rc.1"))
})

test("counts each canonical Go tag once even when the list repeats or includes invalid versions", async () => {
  const rename = { ...renames.metrics, renamed: [
    ...renames.metrics.renamed, ...Array(40).fill("v0.5.4"), "v0.6", "v0.06.0", "v0.6.3+metadata", "v0.6.0.1",
  ] }
  const { requests, deps, mod, latest, list } = proxy(rename)
  expect(await goLatest(new HttpClient(deps), rename.name)).toMatchObject({ error: { message: renamedMessage(rename) } })
  expect(requests).toEqual([latest, mod(rename.latest), list, ...rename.scanned.map(mod)])
})

test("does not claim a newest legacy release past an unreadable manifest", async () => {
  const rename = renames.metrics
  const { requests, deps, mod, latest, list } = proxy(rename)
  const client = new HttpClient({ ...deps, fetch: async (request) => {
    const response = await deps.fetch(request)
    return String(request) === mod("v0.5.4") ? new Response("go 1.21\n") : response
  } })
  expect(await goLatest(client, rename.name)).toMatchObject({ error: { message: MISMATCH } })
  expect(requests).toEqual([latest, mod(rename.latest), list, mod("v0.5.4")])
})

test("discloses a truncated legacy search without changing the catalog", async () => {
  const rename = { ...renames.metrics, latest: "v0.50.0", own: ["v0.1.0"],
    renamed: [...Array.from({ length: 39 }, (_, i) => `v0.${i + 2}.0`), "v0.50.0"] }
  const { requests, deps } = proxy(rename)
  const result = await updateVersions({ catalog: [item(rename.name, "v0.1.0")], date }, deps)
  expect(requests.filter(url => url.endsWith(".mod"))).toHaveLength(33)
  expect(result.errors).toHaveLength(1)
  expect(result.errors[0]?.message).toContain("checked 32 of 40, scan truncated")
  expect(result.changes).toEqual([])
  expect(result.skipped).toEqual([])
  expect(result.sources_succeeded).toBe(0)
})
