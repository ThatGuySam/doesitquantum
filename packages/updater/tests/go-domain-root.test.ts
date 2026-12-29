import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields } from "../../../scripts/entry-text"
import { catalogCoverage } from "../src/core/commands/coverage"
import { updateDependencies } from "../src/core/commands/dependencies"
import { updateVersions } from "../src/core/commands/versions"
import { isGoModulePath } from "../src/core/map"

const date = "2026-12-29"
const id = "go.opencensus.io"
const proxy = "https://proxy.golang.org/go.opencensus.io"
const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry
const entry = { ...base, id, ecosystem: "go", registry: `go/${id}`, latest_known_version: "v0.24.0",
  latest_known_version_checked: date, latest_known_version_source: proxy + "/@latest" }
const catalog = [{ entry, key: entryKey(entry), path: entryFile(entry), text: "" }]

// Synthetic proxy responses for the public module path and its recorded version.
function replay(declared: string) {
  const requests: string[] = []
  const deps = {
    now: () => Date.parse(date), wait: async () => {},
    fetch: async (input: URL | Request | string) => {
      const url = String(input)
      requests.push(url)
      if (url === proxy + "/@latest") return Response.json({ Version: "v0.24.0" })
      if (url === proxy + "/@v/v0.24.0.mod") return new Response(`module ${declared}\nrequire google.golang.org/grpc v1.33.2\n`)
      return new Response(null, { status: 404 })
    },
  }
  return { requests, deps }
}

test("Go domain-root modules use only the module proxy for versions and requirements", async () => {
  expect(catalogCoverage(catalog, { date }).entries[0]?.commands).toEqual(["update versions", "update dependencies"])
  const { requests, deps } = replay(id)
  const result = await updateVersions({ catalog, date }, deps)
  expect(result.errors).toEqual([])
  expect(result.skipped[0]?.reason).toBe("same version")
  const dependencies = await updateDependencies({ catalog, date }, deps)
  expect(dependencies.errors).toEqual([])
  expect(dependencies.changes).toMatchObject([{ fields: { dependencies: [{
    target: "go/google.golang.org/grpc", constraint: "v1.33.2",
  }] } }])
  expect(requests).toEqual([proxy + "/@latest", proxy + "/@v/v0.24.0.mod", proxy + "/@v/v0.24.0.mod"])
})

test("a domain-root module still needs a matching manifest and a well-formed host", async () => {
  for (const path of ["net/http", "crypto/tls", "fmt", "go..example", "go.example.", "go-.example",
    "go.-example", "go_example.org", "127.0.0.1", "https://example.org"]) expect(isGoModulePath(path)).toBe(false)
  for (const command of [updateVersions, updateDependencies]) {
    const { deps } = replay("other.example")
    const result = await command({ catalog, date }, deps)
    expect(result.changes).toEqual([])
    expect(result.errors[0]?.message).toContain("Manifest does not match")
  }
})
