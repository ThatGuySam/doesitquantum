import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields } from "../../../scripts/entry-text"
import type { DirectDependency } from "../../../scripts/product"
import { classifyPackage } from "../src/core/classify"
import { discoverPackages } from "../src/core/commands/discover-packages"
import { HttpClient, sha256 } from "../src/core/http"
import { PACKAGE_ECOSYSTEMS } from "../src/core/map"
import { readPackageRanking } from "../src/core/sources/ecosystems"
import { encodeChanges, type CatalogInput } from "../src/core/types"
import fixtures from "./fixtures/package-discovery.json"

const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry
const date = "2026-12-09"

test.each(PACKAGE_ECOSYSTEMS)("reads recorded %s ranks in source order", async (registry) => {
  const fixture = fixtures[registry]
  const client = new HttpClient({
    now: () => Date.parse(fixture.retrieved_at),
    fetch: async (url) => {
      if (registry === "go" && String(url) !== fixture.final_url) return new Response(null, { status: 403 })
      expect(String(url)).toBe(fixture.final_url)
      return Response.json(fixture.body)
    },
  })
  const result = await readPackageRanking(client, registry)
  expect(result.rows.map(({ rank }) => rank)).toEqual([1, 2, 3, 4, 5])
  expect(result.rows[0]?.name).toBe({
    npm: "semver", crates: "hashbrown", pypi: "boto3", rubygems: "bundler", go: "github.com/stretchr/testify",
  }[registry])
  expect(result.sources).toMatchObject([{ url: fixture.final_url, retrieved_at: fixture.retrieved_at }])
  expect(result.errors.map(({ status }) => status)).toEqual(registry === "go" ? [403] : [])
})

test("adds exactly the requested number after excluding aliases and normalized names", async () => {
  const catalog: CatalogInput[] = [
    { ...base, ecosystem: "pypi", id: "aws-sdk", name: "AWS SDK", aliases: ["pypi/boto3"] },
    { ...base, ecosystem: "pypi", id: "python-types", name: "Typing_Extensions", aliases: [] },
  ].map((entry) => ({ entry, path: entryFile(entry), key: entryKey(entry), text: "" }))
  const records = [fixtures.pypi, fixtures.packaging, fixtures["packaging-exact"], fixtures.certifi, fixtures["certifi-exact"]]
  const fetch = async (url: URL | Request | string) => {
    const fixture = records.find(({ final_url }) => final_url === String(url))
    if (!fixture) throw new Error(`Unexpected fetch ${url}`)
    return Response.json(fixture.body)
  }
  const input = { catalog, date, options: { registry: "pypi" as const, count: 2 } }
  const deps = { fetch, now: () => Date.parse(fixtures.pypi.retrieved_at), wait: async () => {} }
  const result = await discoverPackages(input, deps)
  expect(result.errors).toEqual([])
  expect(result.skipped.map(({ key }) => key)).toEqual(["pypi/boto3", "pypi/typing-extensions"])
  expect(result.cursor).toBe("4")
  const added = result.changes.filter((change) => change.op === "add-entry")
  expect(added.map(({ key }) => key)).toEqual(["pypi/certifi", "pypi/packaging"])
  for (const change of added) {
    expect(change.entry.registry).toBe(change.key)
    expect(change.entry.latest_known_version_source).toBe(`https://pypi.org/pypi/${change.entry.id}/json`)
    expect(change.entry.latest_known_version).toBeTruthy()
    expect(change.changelog.type).toBe("added")
    expect(change.entry.confidence).toBe("unverified")
    expect(change.evidence).toHaveLength(3)
  }
  const snapshot = result.changes.find((change) => change.op === "write-file")
  expect(snapshot?.path).toBe("lists/registries/pypi/2026-12-09.json")
  const { items, sha256: digest, feed_url } = JSON.parse(snapshot!.content)
  expect(items).toHaveLength(5)
  expect(feed_url).toBe(fixtures.pypi.final_url)
  expect(digest).toBe(await sha256(new TextEncoder().encode(JSON.stringify(items))))
  expect(encodeChanges((await discoverPackages(input, deps)).changes)).toBe(encodeChanges(result.changes))
})

test.each([
  ["@types/x", "types-or-data-only"], ["eslint-plugin-x", "build-time-only"],
  ["ws", "unreviewed"], ["left-pad", "no-network-no-public-key"], ["openssl-sys", "direct"],
])("classifies %s as %s", (name, reason) => {
  expect(classifyPackage({ name, dependencies: [] }, new Set()).applicability.reason_code).toBe(reason)
})

test("keeps a package eligible for review without a declaration or with an applicable runtime dependency", () => {
  expect(classifyPackage({ name: "ky", description: "Tiny and elegant HTTP client",
    keywords: ["fetch", "typescript", "http"], dependencies: [] }, new Set()).applicability.reason_code).toBe("unreviewed")
  expect(classifyPackage({ name: "zod", keywords: ["typescript"] }, new Set()).applicability.reason_code).toBe("unreviewed")
  expect(classifyPackage({ name: "local-package" }, new Set()).applicability.reason_code).toBe("unreviewed")
  expect(classifyPackage({ name: "local-package", dependencies: [{
    target: "npm/axios", constraint: "1.22.0", usage: "runtime", source: "https://registry.npmjs.org/axios/1.22.0",
  }] }, new Set(["npm/axios"])).applicability.reason_code).toBe("unreviewed")
})

test("keeps installers and applicable build dependencies in scope for network review", () => {
  const build: DirectDependency = { target: "npm/axios", constraint: "1.22.0", phase: "build", usage: "possible",
    source: "https://registry.npmjs.org/axios/1.22.0" }
  expect(classifyPackage({ name: "css-loader", installScript: true, dependencies: [] }, new Set()).applicability.value)
    .toBe("applicable")
  expect(classifyPackage({ name: "css-loader", dependencies: [build] }, new Set([build.target])).applicability.value)
    .toBe("applicable")
})

test.each([
  ["vite", "Development server and build tool.", "unreviewed"],
  ["webpack-dev-server", "Development server for webpack.", "unreviewed"],
  ["next", "React framework.", "unreviewed"],
  ["astro", "Web framework.", "unreviewed"],
  ["wrangler", "Cloudflare CLI.", "unreviewed"],
  ["gopls", "Go language server.", "unreviewed"],
  ["prettier", "Opinionated code formatter.", "build-time-only"],
  ["css-loader", "Loads CSS for webpack.", "build-time-only"],
  ["webpack", "Dev tool with a network client.", "unreviewed"],
])("classifies developer tool %s using network evidence", (name, description, reason) => {
  expect(classifyPackage({ name, description, dependencies: [] }, new Set()).applicability.reason_code).toBe(reason)
})
