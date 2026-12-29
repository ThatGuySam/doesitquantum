import { expect, test } from "bun:test"
import { entryFile, entryKey, parseEntryFields } from "../../../scripts/entry-text"
import type { Applicability, DirectDependency } from "../../../scripts/product"
import { classifyPackage } from "../src/core/classify"
import { discoverPackages } from "../src/core/commands/discover-packages"
import { HttpClient, sha256 } from "../src/core/http"
import { PACKAGE_ECOSYSTEMS } from "../src/core/map"
import { readPackageRanking } from "../src/core/sources/ecosystems"
import { encodeChanges, type CatalogInput } from "../src/core/types"
import fixtures from "./fixtures/package-discovery.json"

const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry
const date = "2026-12-09"
type ReasonCode = Applicability["reason_code"]

test.each([...PACKAGE_ECOSYSTEMS])("reads recorded %s ranks in source order", async (registry) => {
  const fixture = fixtures[registry]
  // RubyGems starts at ten rows per page. The recorded body is unchanged.
  const feed = registry === "rubygems" ? fixture.final_url.replace("per_page=100", "per_page=10") : fixture.final_url
  const client = new HttpClient({
    now: () => Date.parse(fixture.retrieved_at),
    fetch: async (url) => {
      if (registry === "go" && String(url) !== feed) return new Response(null, { status: 403 })
      expect(String(url)).toBe(feed)
      return Response.json(fixture.body)
    },
  })
  const result = await readPackageRanking(client, registry)
  expect(result.rows.map(({ rank }) => rank)).toEqual([1, 2, 3, 4, 5])
  expect(result.rows[0]?.name).toBe({
    npm: "semver", crates: "hashbrown", pypi: "boto3", rubygems: "bundler", go: "github.com/stretchr/testify",
  }[registry])
  expect(result.sources).toMatchObject([{ url: feed, retrieved_at: fixture.retrieved_at }])
  expect(result.errors.map(({ status }) => status)).toEqual(registry === "go" ? [403] : [])
})

test("discovers Go dependencies from the same manifest used for identity verification", async () => {
  const name = "example.com/demo"
  const url = `https://proxy.golang.org/${name}/@v/v1.0.0.mod`
  const requests: string[] = []
  const result = await discoverPackages({ catalog: [], date, options: { registry: "go", count: 1 } }, {
    now: () => Date.parse(date), wait: async () => {},
    fetch: async (request) => {
      requests.push(String(request))
      if (String(request).includes("packages.ecosyste.ms")) return Response.json([{ name, dependent_packages_count: 123 }])
      if (String(request).endsWith("@latest")) return Response.json({ Version: "v1.0.0" })
      if (String(request) !== url) return new Response(null, { status: 404 })
      return new Response([`module "${name}" // fixture`, "  require ( // direct", "    module.example.com/lib v1.0.2",
        "    example.com/extra v1.0.3 // indirect", "  )", "require example.com/util v1.0.4"].join("\r\n"))
    },
  })
  expect(result.errors).toEqual([])
  const change = result.changes.find((item) => item.op === "add-entry")
  expect(change?.entry.dependencies).toMatchObject([
    { target: "go/example.com/util", source: url }, { target: "go/module.example.com/lib", source: url },
  ])
  expect(requests).toHaveLength(3)
  expect(change?.evidence.map((source) => source.url)).toEqual(requests)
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

const nameReasons: [string, ReasonCode][] = [
  ["@types/x", "types-or-data-only"], ["eslint-plugin-x", "build-time-only"],
  ["ws", "unreviewed"], ["left-pad", "no-network-no-public-key"], ["openssl-sys", "direct"],
]

test.each(nameReasons)("classifies %s as %s", (name, reason) => {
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

const developerTools: [string, string, ReasonCode][] = [
  ["vite", "Development server and build tool.", "unreviewed"],
  ["webpack-dev-server", "Development server for webpack.", "unreviewed"],
  ["next", "React framework.", "unreviewed"],
  ["astro", "Web framework.", "unreviewed"],
  ["wrangler", "Cloudflare CLI.", "unreviewed"],
  ["gopls", "Go language server.", "unreviewed"],
  ["prettier", "Opinionated code formatter.", "build-time-only"],
  ["css-loader", "Loads CSS for webpack.", "build-time-only"],
  ["webpack", "Dev tool with a network client.", "unreviewed"],
]

test.each(developerTools)("classifies developer tool %s using network evidence", (name, description, reason) => {
  expect(classifyPackage({ name, description, dependencies: [] }, new Set()).applicability.reason_code).toBe(reason)
})

// `served` lets a test model a server that ignores per_page.
function pagedRubyGems(total: number, oversize: (size: number, page: number) => boolean, served = (size: number) => size) {
  const requests: string[] = []
  const client = new HttpClient({
    now: () => Date.parse(fixtures.rubygems.retrieved_at), wait: async () => {},
    fetch: async (input) => {
      const url = new URL(String(input))
      const size = Number(url.searchParams.get("per_page"))
      const page = Number(url.searchParams.get("page"))
      requests.push(`${url.origin}${url.pathname} ${size}/${page}`)
      if (oversize(size, page)) return new Response(new Uint8Array(4_000_001))
      const start = (page - 1) * size
      return Response.json(Array.from({ length: Math.max(0, Math.min(served(size), total - start)) }, (_, i) =>
        ({ name: `gem-${start + i + 1}`, downloads: total - start - i, downloads_period: "total" })))
    },
  })
  const feed = "https://packages.ecosyste.ms/api/v1/registries/rubygems.org/packages"
  return { client, requests, pages: (...pages: string[]) => pages.map((page) => `${feed} ${page}`) }
}

test("rereads an oversized RubyGems page at a smaller size from the same rank", async () => {
  const { client, requests, pages } = pagedRubyGems(17, (size, page) => size === 10 && page === 2)
  const result = await readPackageRanking(client, "rubygems")
  expect(result.errors).toEqual([])
  expect(requests).toEqual(pages("10/1", "10/2", "5/3", "5/4"))
  expect(result.rows.map(({ rank, name }) => `${rank}:${name}`)).toEqual(Array.from({ length: 17 }, (_, i) => `${i + 1}:gem-${i + 1}`))
  expect(result.sources.map(({ url }) => new URL(url).search.replace(/^.*&per_page=/, ""))).toEqual(["10&page=1", "5&page=3", "5&page=4"])
  expect(result.rows[16]?.evidence).toBe(result.sources[2])
  expect(result.sources.every(({ sha256 }) => /^[a-f0-9]{64}$/.test(sha256 ?? ""))).toBe(true)
})

test("reports the body cap once every smaller RubyGems page size is exhausted", async () => {
  const { client, requests, pages } = pagedRubyGems(300, () => true)
  const result = await readPackageRanking(client, "rubygems")
  expect(requests).toEqual(pages("10/1", "5/1", "1/1"))
  expect(result.rows).toEqual([])
  expect(result.errors).toMatchObject([{ host: "packages.ecosyste.ms", status: 200, message: "Response exceeds 4000000 bytes" }])
})

test("stops a shrunken RubyGems ranking at the page request budget", async () => {
  const { client, requests } = pagedRubyGems(300, (size) => size > 5)
  const result = await readPackageRanking(client, "rubygems")
  expect(requests).toHaveLength(40)
  expect(result.rows).toHaveLength(190)
  expect(result.rows.at(-1)).toMatchObject({ rank: 190, name: "gem-190" })
  expect(result.complete).toBe(false)
  expect(result.errors).toMatchObject([{ status: null, message: "Package ranking stopped after 40 page requests" }])
})

const tenPages = Array.from({ length: 30 }, (_, i) => `10/${i + 1}`)

test("reads a full RubyGems ranking in thirty pages of ten", async () => {
  const { client, requests, pages } = pagedRubyGems(1000, () => false)
  const result = await readPackageRanking(client, "rubygems")
  expect(result.errors).toEqual([])
  expect(requests).toEqual(pages(...tenPages))
  expect(result.rows).toHaveLength(300)
  expect(result.rows.at(-1)).toMatchObject({ rank: 300, name: "gem-300" })
})

// Body bytes received from the ecosyste.ms RubyGems downloads ranking on 2026-12-14, by per_page and then page.
// The 50-row page 1 was cut off above 8,388,608 bytes, so only that lower bound is recorded. No other size was measured.
const measuredRubyGemsBytes: Record<number, number[]> = {
  50: [8_388_609, 4_746_250, 5_469_742, 5_375_399, 4_903_143, 5_870_840],
  10: [
    3_642_743, 2_183_311, 1_882_342, 1_895_888, 1_967_375, 798_803, 972_269, 1_530_883, 855_668, 588_631,
    457_315, 1_509_653, 552_845, 714_466, 2_235_467, 1_279_386, 497_117, 768_105, 704_905, 2_125_890,
    1_410_674, 1_018_932, 1_453_715, 432_714, 587_112, 2_101_204, 1_738_272, 839_013, 453_043, 739_312,
  ],
}

test("starts RubyGems at a page size whose measured bodies all fit under the response cap", async () => {
  expect(measuredRubyGemsBytes[50]!.every((bytes) => bytes > 4_000_000)).toBe(true)
  expect(measuredRubyGemsBytes[10]!.every((bytes) => bytes <= 4_000_000)).toBe(true)
  const overCap: string[] = []
  const { client, requests, pages } = pagedRubyGems(1000, (size, page) => {
    const bytes = measuredRubyGemsBytes[size]?.[page - 1]
    // An unmeasured page counts as over the cap, so the reader cannot pass by asking for a size nobody measured.
    const over = bytes === undefined || bytes > 4_000_000
    if (over) overCap.push(`${size}/${page}`)
    return over
  })
  const result = await readPackageRanking(client, "rubygems")
  expect(overCap).toEqual([])
  expect(requests).toEqual(pages(...tenPages))
  expect(result.errors).toEqual([])
  expect(result.rows.map(({ rank, name }) => `${rank}:${name}`)).toEqual(Array.from({ length: 300 }, (_, i) => `${i + 1}:gem-${i + 1}`))
})

test("fails closed when a RubyGems page holds more rows than per_page asked for", async () => {
  const { client, requests, pages } = pagedRubyGems(300, () => false, () => 100)
  const result = await readPackageRanking(client, "rubygems")
  // No rank is assigned from a page whose size the server did not honour, and a parse failure is not retried.
  expect(requests).toEqual(pages("10/1"))
  expect(result.rows).toEqual([])
  expect(result.sources).toEqual([])
  expect(result.errors).toMatchObject([{ host: "packages.ecosyste.ms", status: 200, message: "Expected at most 10 package ranking rows, got 100" }])
})

test("fails closed when a crates.io page holds more rows than per_page asked for", async () => {
  const requests: string[] = []
  const client = new HttpClient({
    now: () => Date.parse(fixtures.crates.retrieved_at), wait: async () => {},
    fetch: async (input) => {
      requests.push(String(input))
      return Response.json({ crates: Array.from({ length: 101 }, (_, i) => ({ name: `crate-${i + 1}`, downloads: 1000 - i })) })
    },
  })
  const result = await readPackageRanking(client, "crates")
  expect(requests).toEqual(["https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=1"])
  expect(result.rows).toEqual([])
  expect(result.sources).toEqual([])
  expect(result.errors).toMatchObject([{ host: "crates.io", status: 200, message: "Expected at most 100 package ranking rows, got 101" }])
})

test("recovers all 300 ranks after one oversized RubyGems page", async () => {
  const { client, requests, pages } = pagedRubyGems(1000, (size, page) => size === 10 && page === 1)
  const result = await readPackageRanking(client, "rubygems")
  expect(result.errors).toEqual([])
  expect(requests).toEqual(pages("10/1", "5/1", "5/2", ...tenPages.slice(1)))
  expect(result.rows.map(row => row.name)).toEqual(Array.from({ length: 300 }, (_, i) => `gem-${i + 1}`))
})

test("restores normal page sizes after an isolated gem requires a one-row request", async () => {
  const { client, requests, pages } = pagedRubyGems(300, (size, page) => size > 1 && page === 1)
  const result = await readPackageRanking(client, "rubygems")
  expect(result.errors).toEqual([])
  expect(requests).toEqual(pages("10/1", "5/1", "1/1", "1/2", "1/3", "1/4", "1/5", "5/2", ...tenPages.slice(1)))
  expect(result.rows.map(({ name }) => name)).toEqual(Array.from({ length: 300 }, (_, i) => `gem-${i + 1}`))
})

test("refuses to overwrite a snapshot when the server repeats a RubyGems page", async () => {
  const page = Array.from({ length: 10 }, (_, i) => ({ name: `gem-${i + 1}`, downloads: 100 - i }))
  const requests: string[] = []
  const result = await discoverPackages({ catalog: [], date, cursor: "10", options: { registry: "rubygems" } }, {
    now: () => Date.parse(date), wait: async () => {},
    fetch: async (url) => {
      requests.push(String(url))
      return Response.json(page)
    },
  })
  expect(requests).toHaveLength(2)
  expect(result.sources_succeeded).toBe(1)
  expect(result.changes).toEqual([])
  expect(result.errors).toMatchObject([{ url: requests[1], message: "Repeated package in ranking: gem-1" }])
})

test("uses the actual Go ranking fallback as the snapshot source after an empty primary feed", async () => {
  const fallback = "https://shape-of-go.pages.dev/data/search.json"
  const result = await discoverPackages({ catalog: [], date, cursor: "1", options: { registry: "go" } }, {
    now: () => Date.parse(date), wait: async () => {},
    fetch: async (url) => Response.json(String(url) === fallback ? [["example.com/demo", 0, 90]] : []),
  })
  const snapshot = result.changes.find((change) => change.op === "write-file")
  expect(result.errors).toEqual([])
  expect(snapshot?.evidence).toMatchObject([{ url: fallback }])
  expect(JSON.parse(snapshot!.content).feed_url).toBe(fallback)
})

test("reports a duplicate Go fallback ranking without emitting any ranks", async () => {
  const fallback = "https://shape-of-go.pages.dev/data/search.json"
  const row = ["example.com/demo", 0, 90]
  const result = await readPackageRanking(new HttpClient({
    fetch: async (url) => Response.json(String(url) === fallback ? [row, row] : []),
  }), "go")
  expect(result.rows).toEqual([])
  expect(result.complete).toBe(false)
  expect(result.errors).toMatchObject([{ url: fallback, message: "Repeated package in ranking: example.com/demo" }])
})

test("Rust discovery attributes descriptions to the selected release and keeps ranking evidence separate", async () => {
  const name = "example-crate"
  const version = "1.2.3"
  const metadata = "https://crates.io/api/v1/crates/example-crate/1.2.3"
  const ranking = "https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=1"
  const sparse = "https://index.crates.io/ex/am/example-crate"
  const release = { crate: name, num: version, yanked: false, description: "Release description" }
  const check = async (details: object) => {
    const requests: string[] = []
    const report = await discoverPackages({ catalog: [], date, options: { registry: "crates", count: 1 } }, {
      now: () => Date.parse(date), wait: async () => {},
      fetch: async (input) => {
        requests.push(String(input))
        if (String(input) === ranking) return Response.json({ crates: [{ name, downloads: 500, description: "Old ranking." }] })
        if (String(input) === sparse) return Response.json({ name, vers: version, yanked: false, deps: [] })
        if (String(input) === metadata) return Response.json({ version: details })
        throw new Error("Unexpected fixture URL")
      },
    })
    expect(requests).toEqual([ranking, sparse, metadata])
    return report
  }
  const report = await check(release)
  expect(report.errors).toEqual([])
  const addition = report.changes.find(({ op }) => op === "add-entry")
  expect(addition).toMatchObject({
    entry: { description: "Release description.", description_source: metadata, latest_known_version_source: sparse },
    evidence: [{ url: ranking }, { url: sparse }, { url: metadata }],
  })
  const absent = await check({ ...release, description: null })
  expect(absent.changes.find(({ op }) => op === "add-entry")).toMatchObject({
    entry: { description: null, description_source: null },
  })
  for (const changes of [{ crate: "other" }, { num: "1.1.0" }, { yanked: true }, { yanked: undefined }]) {
    const bad = await check({ ...release, ...changes })
    expect(bad.errors).toMatchObject([{ url: metadata }])
    expect(bad.changes.some(({ op }) => op === "add-entry")).toBe(false)
  }
})
