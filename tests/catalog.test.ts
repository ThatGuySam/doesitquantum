import { describe, expect, test } from "bun:test"
import { assessCells, assessAdditionalScopes, type Scope } from "../scripts/assessment"
import { as_of, publicEntry } from "../scripts/as-of"
import { applyDependencyAssessments, dependencyIndex, dependencySummary } from "../scripts/dependencies"
import { duplicateDisplayNameProblems, duplicateMatches } from "../scripts/duplicates"
import { PACKAGE_ECOSYSTEMS, scoreImportance } from "../scripts/importance"
import { checkStatusChanges } from "../scripts/changelog"
import { describe as describeEntry, lookupEntry } from "../packages/cli/src/cli"
import { openFlags, type FlagRecord } from "../scripts/flags"
import { entryFile, loadMarkdownCatalog, parseCatalogItem, parseEntry, validateRelationships } from "../scripts/markdown"
import { generateCatalogDocs, generateReadme, README_BUDGETS } from "../scripts/readme"
import { checkApplicability, checkRegistryMetadata, type DirectDependency } from "../scripts/product"
import type { Entry } from "../scripts/schema"

const entry: Entry = {
  id: "test",
  name: "Test Product",
  kind: "package",
  ecosystem: "npm",
  vendor: null,
  parent: null,
  uses_public_key_crypto: "yes",
  key_exchange: {
    status: "pq-default",
    since_version: "3.0",
    algorithm: "ML-KEM",
    note: "Test note",
    sources: [{
      url: "https://example.com/release",
      title: "Release notes",
      published: null,
      accessed: "2026-12-03",
      quote: "Uses ML-KEM by default.",
    }],
  },
  signatures: { status: "unknown", since_version: null, algorithm: null, note: "", sources: [] },
  summary: "An example for schema checks.",
  last_verified: "2026-12-03",
  confidence: "primary",
}

function document(value: Entry = entry, extra: Record<string, unknown> = {}): string {
  return `---\n${JSON.stringify({ schema_version: value.scopes ? 2 : 1, ...value, ...extra })}\n---\n\n${value.summary}\n`
}

test("requires setup status whenever a capability declares a setup requirement", () => {
  const key_exchange = { ...entry.key_exchange, requires: ["flag"] as const }
  expect(() => parseEntry(document(entry, { key_exchange }))).toThrow("setup requirements need pq-opt-in")
  const setup = parseEntry(document(entry, { key_exchange: { ...key_exchange, status: "pq-opt-in" } }))
  expect(setup.entry.key_exchange.requires).toEqual(["flag"])
  expect(parseEntry(document(entry, { key_exchange: { ...entry.key_exchange, status: "pq-opt-in" } }))
    .warnings).toContain("key_exchange.requires: describe the setup needed to use this capability")
})

test.each(["unknown", "needs-info", "not-pq", "not-applicable"] as const)(
  "rejects setup labels on %s even during a default-status scan", (status) => {
    const key_exchange = { ...entry.key_exchange, status, requires: ["setting"] }
    expect(() => parseEntry(document(entry, { key_exchange }), { allowPendingSetup: true }))
      .toThrow("setup requirements need pq-opt-in")
  },
)

test("former paths cannot shadow a current route or another alias after case folding", () => {
  const first = { ...entry, ecosystem: "go", id: "example.com/Product", aliases: ["go/example.com/Old"] }
  for (const alias of ["go/example.com/product", "go/example.com/OLD"]) {
    const second = { ...entry, id: "other", aliases: [alias] }
    const problems = validateRelationships([second, first].map(entry => ({ entry, path: entryFile(entry) })))
    expect(problems).toContainEqual(expect.stringContaining("alias collides"))
  }
})

test.each(["Official statements", "List credits"])("rejects repeated generated %s headings", (title) => {
  const text = `${document()}\n## ${title}\n\nOld text\n\n## ${title}\n\nNew text\n`
  expect(parseCatalogItem(entryFile(entry), text.replaceAll("\n", "\r\n")).problems)
    .toContain(`duplicate ${title} section`)
})

test("requires quoted evidence and verified confidence for pq-default", () => {
  expect(() => parseEntry(document(entry, { confidence: "unverified" }))).toThrow("pq-default needs verified confidence")
  expect(parseEntry(document(entry, { confidence: "unverified" }), { reportGreenEvidence: true }).warnings)
    .toContain("key_exchange: pq-default needs verified confidence")
  const sources = entry.key_exchange.sources.map(({ quote: _quote, ...source }) => source)
  expect(() => parseEntry(document(entry, { key_exchange: { ...entry.key_exchange, sources } })))
    .toThrow("pq-default needs a quoted source")
})

test("show accepts exact names and supported aliases, but never guesses a shared ID", () => {
  const old = { ...entry, id: "new", name: "New library", aliases: ["npm/old", "npm/test"] }
  const sameId = { ...entry, ecosystem: "tool", name: "Example CLI" }
  const entries = [sameId, old]
  expect(lookupEntry(entries, " New Library ")).toBe(old)
  expect(lookupEntry(entries, "npm/OLD")).toBe(old)
  expect(lookupEntry(entries, "old")).toBe(old)
  expect(lookupEntry(entries, "TOOL/test")).toBe(sameId)
  expect(lookupEntry(entries, "npm/test")).toBe(old)
  expect(lookupEntry(entries, "unlisted")).toBeUndefined()
  for (const candidates of [entries, entries.toReversed()]) {
    expect(() => lookupEntry(candidates, "test")).toThrow("npm/new, tool/test")
  }
  expect(() => lookupEntry([entry, sameId], "test")).toThrow("npm/test, tool/test")
})

test("shows open review flags consistently in the export, catalog page, and CLI", () => {
  const record: FlagRecord = {
    id: "0123456789abcdef", key: "npm/test", capability: "key_exchange", kind: "vendor-table-contradicts",
    opened: "2026-12-09", state: "open", severity: "review", signal: "vendor", entry_status: "pq-default",
    observed: "Opt in", summary: "The vendor documents required setup.", method: "signals:vendor",
    evidence: [{ url: "https://example.com/readiness", retrieved_at: "2026-12-09T20:10:00Z" }],
  }
  const items = [{ path: entryFile(entry), entry }]
  const readme = "<!-- BEGIN GENERATED CATALOG -->\n<!-- END GENERATED CATALOG -->"
  const index = dependencyIndex([entry])
  const flags = openFlags([record])
  expect(publicEntry(entry, index, flags).open_flags).toEqual([{
    id: record.id, kind: record.kind, severity: record.severity, opened: record.opened, summary: record.summary,
  }])
  expect(generateCatalogDocs(readme, items, flags).get("docs/catalog/npm.md")).toContain(
    "**[Test Product](https://doesitquantum.com/npm/test/)** ⚑",
  )
  expect(describeEntry(entry, index, flags)).toContain(
    "⚑ review · vendor-table-contradicts · 2026-12-09 — The vendor documents required setup.",
  )
  expect(publicEntry(entry, index, openFlags([record, { ...record, state: "resolved" }])).open_flags).toEqual([])
  expect(generateCatalogDocs(readme, items, openFlags([{ ...record, severity: "info" }]))
    .get("docs/catalog/npm.md")).not.toContain("⚑")
})

test("exports the three dependency summary states", () => {
  const target: Entry = {
    ...entry, id: "legacy", name: "Legacy TLS", registry: "npm/legacy-tls",
    key_exchange: { ...entry.key_exchange, status: "not-pq", since_version: null },
  }
  const byKey = dependencyIndex([target])
  const edge: DirectDependency = {
    target: "npm/legacy-tls", constraint: "*", source: "https://example.com/metadata", usage: "runtime",
  }
  const none = { state: "none-found", text: "No quantum-vulnerable dependencies have been found yet." }
  const unchecked = { state: "not-checked", text: "Dependencies have not been checked yet." }
  expect(dependencySummary(entry, byKey)).toEqual(unchecked)
  expect(dependencySummary({ ...entry, dependencies: [] }, byKey)).toEqual(none)
  expect(dependencySummary({ ...entry, dependencies: [{ ...edge, target: "npm/unlisted" }] }, byKey)).toEqual(none)
  for (const basis of ["inferred", "fingerprint-matched"] as const) {
    expect(dependencySummary({ ...entry, dependencies: [{ ...edge, basis, usage: "possible" }] }, byKey))
      .toEqual(unchecked)
  }
  expect(publicEntry({ ...entry, dependencies: [edge, edge] }, byKey).dependency_summary).toEqual({
    state: "found", text: "Quantum-vulnerable dependencies: Legacy TLS.",
  })
})

test("validates dependency basis metadata while keeping the legacy default", () => {
  const edge = { target: "npm/test", constraint: "*", usage: "possible", source: "https://example.com/metadata" }
  const problems: string[] = []
  checkRegistryMetadata({ dependencies: [edge, { ...edge, basis: "bundled-observed" }] }, problems)
  expect(problems).toEqual([])
  checkRegistryMetadata({ dependencies: [{ ...edge, basis: "unsupported" }] }, problems)
  expect(problems).toHaveLength(1)
  expect(problems[0]).toContain("basis")
})

describe("Markdown catalog", () => {
  test("converts every structured field, including the precise source quote", () => {
    expect(parseEntry(document())).toEqual({ entry, warnings: [] })
  })

  test("an unknown capability needs no sources, but a claim does", () => {
    expect(parseEntry(document()).entry.signatures.sources).toEqual([])
    const value = structuredClone(entry)
    value.key_exchange.sources = []
    expect(() => parseEntry(document(value))).toThrow("needs at least one source")
  })

  test("requires an exact non-empty quote on every source for a claim", () => {
    const value = structuredClone(entry)
    const source = value.key_exchange.sources[0]
    if (!source) throw new Error("fixture must have a source")
    value.key_exchange.sources.push({ ...source, quote: "  " })
    expect(() => parseEntry(document(value))).toThrow("sources[1].quote: exact quote required")
  })

  test("rejects a non-HTTPS source", () => {
    expect(() => parseEntry(document().replace("https://", "http://"))).toThrow("must be an https URL")
  })

  test("warns about unknown nested keys and rejects unrecognized schema versions", () => {
    const parsed = parseEntry(document(entry, {
      key_exchange: { ...entry.key_exchange, effective_date: "2026-12-03" },
      repo_note: "ignored",
    }))
    expect(parsed.entry).toEqual(entry)
    expect(parsed.warnings).toEqual([
      "repo_note: unknown field, omitted from JSON",
      "key_exchange.effective_date: unknown field, omitted from JSON",
    ])
    expect(() => parseEntry(document(entry, { schema_version: 2 }))).toThrow("schema_version")
  })

  test("rejects repeated YAML keys", () => {
    expect(() => parseEntry(document().replace('"schema_version":1', '"schema_version":1,"schema_version":1'))).toThrow("keys must be unique")
  })

  test.each([
    ["npm", "@noble/post-quantum", "catalog/npm/@noble/post-quantum.md", "npm/%40noble/post-quantum"],
    ["go", "github.com/ProtonMail/go-crypto", "catalog/go/github.com/ProtonMail/go-crypto.md", "go/github.com/ProtonMail/go-crypto"],
  ])("preserves %s identity %s in the source file and README links", (ecosystem, id, file, urlPath) => {
    const { entry: parsed } = parseEntry(document({ ...entry, ecosystem, id }))
    expect(parsed.id).toBe(id)
    expect(entryFile(parsed)).toBe(file)
    expect(renderRows([parsed]).join("\n")).toContain(`https://doesitquantum.com/${urlPath}/`)
  })

  test.each([
    ["npm", "test/../path"], ["npm", "@scope"], ["npm", "@scope/pkg/extra"],
    ["npm", "scope/@pkg"], ["npm", "@Scope/pkg"], ["npm", "@scope//pkg"],
    ["npm", "@scope/%2e%2e"], ["npm", "@scope/pkg?x"], ["npm", "@scope/pkg\n"],
    ["npm", "@scope/pkg#x"], ["npm", "@scope/pkg."], ["npm", "scope\\pkg"],
    ["go", "/github.com/ProtonMail/go-crypto"], ["go", "github.com/./Module"],
    ["go", "github.com/Module/"], ["go", "github.com/@owner/Module"],
    ["pypi", "@scope/pkg"], ["pypi", "MixedCase"],
  ])("rejects unsafe or incompatible %s ID %j", (ecosystem, id) => {
    expect(() => parseEntry(document({ ...entry, ecosystem, id }))).toThrow("URL-safe catalog path segments")
  })

  test("rejects paths that would collide on a case-insensitive checkout", () => {
    const modules = ["github.com/ProtonMail/go-crypto", "github.com/protonmail/go-crypto"]
      .map((id): Entry => ({ ...entry, id, ecosystem: "go" }))
      .map((entry) => ({ entry, path: entryFile(entry) }))
    expect(validateRelationships(modules).join("\n")).toContain("differs only by case")
  })

  test("detects duplicate identity, missing or ambiguous parents, and cycles", () => {
    const catalogItem = (entry: Entry, path = entryFile(entry)) => ({ path, entry })
    const child = catalogItem({ ...entry, id: "child", parent: entry.id })
    const first = catalogItem(entry)
    expect(validateRelationships([first, child])).toEqual([])
    expect(validateRelationships([first, catalogItem(entry, "duplicate.md")]).join("\n")).toContain("duplicate entry")
    expect(validateRelationships([child]).join("\n")).toContain("missing parent")
    expect(validateRelationships([child, catalogItem({ ...entry, ecosystem: "pypi" }), catalogItem({ ...entry, ecosystem: "cloud" })]).join("\n")).toContain("ambiguous parent")
    expect(validateRelationships([child, catalogItem({ ...entry, parent: "child" })]).join("\n")).toContain("parent cycle")
  })

  test("validates the full catalog and accepts only unchanged inherited quote gaps", () => {
    const root = new URL("..", import.meta.url).pathname
    const { items, problems, warnings } = loadMarkdownCatalog(root)
    expect(items.length).toBeGreaterThan(0)
    expect(problems).toEqual([])
    const inherited = items.find(({ path }) => warnings.some((warning) =>
      warning.startsWith(`${path}:`) && warning.endsWith("(inherited quote gap)"),
    ))
    if (!inherited) return
    expect(parseEntry(document(inherited.entry)).warnings.join("\n")).toContain("inherited quote gap")
    expect(() => parseEntry(document(inherited.entry), { strictQuotes: true })).toThrow("exact quote required")
    expect(() => parseEntry(document({ ...inherited.entry, summary: "Changed claim" }))).toThrow("exact quote required")
  })
})

test("updates only the README between its markers", () => {
  const readme = "Before\n<!-- BEGIN GENERATED CATALOG -->\nOLD\n<!-- END GENERATED CATALOG -->\nAfter\n"
  const rendered = generateReadme(readme, [{ entry, path: entryFile(entry) }])
  expect(rendered.startsWith("Before\n<!-- BEGIN GENERATED CATALOG -->")).toBe(true)
  expect(rendered.endsWith("<!-- END GENERATED CATALOG -->\nAfter\n")).toBe(true)
  expect(rendered).toContain("### npm")
  expect(rendered).toContain("| ✅ Post-quantum by default | 1 | 1 | 0 |")
  expect(rendered.split("\n")).toContain(
    "- ✅ **[Test Product](https://doesitquantum.com/npm/test/)** · Key exchange: post-quantum by default since 3.0 · ❓ Signatures: unknown · [Roles unknown](https://doesitquantum.com/npm/test/#dependencies) · [Entry](catalog/npm/test.md)",
  )
  expect(generateReadme(rendered, [{ entry, path: entryFile(entry) }])).toBe(rendered)
  expect(() => generateReadme("Missing markers", [])).toThrow("markers")
})

function renderRows(entries: Entry[]): string[] {
  return generateReadme("<!-- BEGIN GENERATED CATALOG --><!-- END GENERATED CATALOG -->", entries.map(
    (entry) => ({ entry, path: entryFile(entry) }),
  )).split("\n")
}

test("uses signatures for the headline when key exchange is not applicable", () => {
  const noKeyExchange = { ...entry.signatures, status: "not-applicable" } satisfies Entry["key_exchange"]
  const signatureOnly: Entry = {
    ...entry,
    key_exchange: noKeyExchange,
    signatures: { ...entry.key_exchange, status: "not-pq", since_version: null },
  }
  const neither: Entry = {
    ...signatureOnly, id: "neither", name: "Neither", signatures: noKeyExchange,
  }
  const rows = renderRows([signatureOnly, neither])
  expect(rows).toContain(
    "- ❌ **[Test Product](https://doesitquantum.com/npm/test/)** · Key exchange: not applicable · ❌ Signatures: not post-quantum · [Roles unknown](https://doesitquantum.com/npm/test/#dependencies) · [Entry](catalog/npm/test.md)",
  )
  expect(rows).toContain(
    "- ➖ **[Neither](https://doesitquantum.com/npm/neither/)** · Key exchange: not applicable · ➖ Signatures: not applicable · [Roles unknown](https://doesitquantum.com/npm/neither/#dependencies) · [Entry](catalog/npm/neither.md)",
  )
  expect(rows).toContain("| ❌ Not post-quantum | 1 | 0 | 1 |")
})

test("lists build tools after counted entries and excludes them from coverage totals", () => {
  const buildOnly: Entry = {
    ...entry, id: "build-only", name: "Build tool", status_changed: "2026-12-05",
    applicability: { value: "not-applicable", reason_code: "build-time-only", reason: "Runs at build time." },
    key_exchange: { ...entry.signatures, status: "not-applicable" },
    signatures: { ...entry.signatures, status: "not-applicable" },
  }
  const rows = renderRows([buildOnly, entry])
  expect(rows).toContain("**1 counted entries across 1 ecosystems.** 1 listed but not counted.")
  const tool = rows.findIndex((row) => row.includes("Build tool"))
  const product = rows.findIndex((row) => row.includes("Test Product"))
  expect(tool).toBeGreaterThan(product)
  expect(rows[tool]).toContain("Runs at build time.")
  expect(rows).toContain("| ✅ Post-quantum by default | 1 | 1 | 0 |")
})

test.each([
  { statuses: ["pq-default", "pq-default"], mark: "✅", answer: "Yes", count: 2 },
  { statuses: ["pq-opt-in", "unknown"], mark: "❌", answer: "Not yet", count: 0 },
  { statuses: ["pq-default", "unknown"], mark: "🟡", answer: "Partly", count: 1 },
] satisfies { statuses: Entry["key_exchange"]["status"][]; mark: string; answer: string; count: number }[])(
  "uses all direct products for the provider's `$answer` answer",
  ({ statuses, mark, answer, count }) => {
    const provider: Entry = {
      ...entry,
      id: "provider",
      name: "Test Provider",
      kind: "cloud-service",
      ecosystem: "cloud",
      key_exchange: entry.signatures,
    }
    const products = statuses.map((status, index): Entry => ({
      ...provider,
      id: `product-${index}`,
      name: `Product ${index}`,
      parent: provider.id,
      key_exchange: { ...entry.key_exchange, status },
    }))
    const decoy: Entry = { ...provider, ecosystem: "web" }
    const otherProduct: Entry = { ...decoy, id: "other-product", parent: decoy.id }
    const rows = renderRows([provider, ...products, decoy, otherProduct])
    expect(rows).toContain(
      `- ${mark} **[Test Provider](https://doesitquantum.com/cloud/provider/)** · ${answer} · ${count} of 2 products post-quantum by default · 📋 Signatures: see products · [Roles unknown](https://doesitquantum.com/cloud/provider/#dependencies) · [Entry](catalog/cloud/provider.md)`,
    )
    expect(rows).toContain(`| 🟡 Partly | ${count === 1 ? 1 : 0} | — | — |`)
  },
)

test("algorithm entries use their own status wording and have quoted first-party evidence", () => {
  const root = new URL("..", import.meta.url).pathname
  const { items, problems } = loadMarkdownCatalog(root)
  expect(problems).toEqual([])
  const algorithms = items.filter(({ entry }) => entry.ecosystem === "standard")
  expect(algorithms.length).toBeGreaterThanOrEqual(21)
  for (const { entry } of algorithms) {
    expect(entry.kind).toBe("algorithm")
    expect(entry.applicability?.value).toBe("applicable")
    const capability = entry.key_exchange.status === "not-applicable" ? entry.signatures : entry.key_exchange
    expect(capability.sources.every(({ quote }) => Boolean(quote))).toBe(true)
    if (capability.status === "not-pq") {
      const operation = capability === entry.signatures
        ? "signatures"
        : entry.signatures.status === "not-pq"
          ? "encryption or signatures"
          : "encryption"
      expect(entry.summary).toBe(`This algorithm does not support post-quantum ${operation}.`)
    } else if (capability.status === "pq-default") {
      expect(["Post-quantum algorithm", "Hybrid: post-quantum combined with a classical algorithm"])
        .toContain(entry.summary)
    }
    const line = renderRows([entry]).find((row) => row.includes("**["))
    expect(line).toBeDefined()
    expect(line).not.toContain("Not yet")
    expect(line).toContain(entry.summary)
  }
})

test("keeps the generated README within GitHub's UTF-8 byte limit", () => {
  const tooBig = `<!-- BEGIN GENERATED CATALOG --><!-- END GENERATED CATALOG -->${"😀".repeat(128 * 1024)}`
  expect(() => generateReadme(tooBig, [])).toThrow("500 KiB")
})

test("splits 1,700 entries into linked ecosystem pages with the same rows", () => {
  const readme = "<!-- BEGIN GENERATED CATALOG --><!-- END GENERATED CATALOG -->"
  const entries = Array.from({ length: 1700 }, (_, index): Entry => ({
    ...entry,
    id: `fixture-${index}`,
    ecosystem: ["npm", "ios-apps", "desktop-apps"][index % 3]!,
    description: "A fixture with enough descriptive text to make the original single file exceed its limit.",
  }))
  const items = [entry, ...entries.slice(1)].map((entry) => ({ entry, path: entryFile(entry) }))
  expect(() => generateReadme(readme, items)).toThrow("500 KiB")
  const docs = generateCatalogDocs(readme, items)
  expect(docs.size).toBe(4)
  expect(docs.get("README.md")).toContain("[iPhone and iPad apps](docs/catalog/ios-apps.md)")
  expect(docs.get("README.md")).toContain("[Desktop apps](docs/catalog/desktop-apps.md)")
  expect(docs.get("README.md")).toContain("**1700 counted entries across 3 ecosystems.**")
  const original = renderRows([entry]).find((line) => line.includes("**[Test Product]"))!
  expect(docs.get("docs/catalog/npm.md")?.split("\n")).toContain(original.replace("[Entry](", "[Entry](../../"))
  expect(() => generateCatalogDocs(readme, items.map(({ entry }) => {
    const sameEcosystem = { ...entry, ecosystem: "npm" }
    return { entry: sameEcosystem, path: entryFile(sameEcosystem) }
  }))).toThrow("docs/catalog/npm.md exceeds")
})

function source(url: string, title: string, published: string | null) {
  return { url, title, published, accessed: "2026-12-03", quote: "Fixture evidence." }
}

test("links the two newest distinct first-party pages with short Markdown-safe titles", () => {
  const fastly: Entry = {
    ...entry,
    ecosystem: "cloud",
    id: "fastly",
    vendor: "Fastly",
    key_exchange: {
      ...entry.key_exchange,
      sources: [
        source("https://fastly.com.evil.example/story", "Lookalike", "2026-12-03"),
        source("https://independent.example/report", "Third-party report", "2026-12-02"),
        source("https://fastly.com/undated", "Undated", null),
        source("https://www.fastly.com/blog/tls", "Earlier release", "2025-04-02"),
        source("https://docs.fastly.com/notes/(tls)?a=1&b=2", "TLS [release] | Fastly Docs", "2026-04-07"),
      ],
    },
    signatures: {
      ...entry.signatures,
      sources: [
        source("https://docs.fastly.com/notes/(tls)?a=1&b=2#duplicates", "Duplicate link", "2025-12-01"),
        source("https://www.fastly.com/old", "Older docs", "2024-04-01"),
      ],
    },
  }
  const row = renderRows([fastly]).find((line) => line.startsWith("- ✅"))
  expect(row).toContain(
    "[TLS &#91;release&#93;](<https://docs.fastly.com/notes/(tls)?a=1&amp;b=2>) · [Earlier release](<https://www.fastly.com/blog/tls>) · [Entry]",
  )
  for (const title of ["Lookalike", "Third-party report", "Duplicate link", "Older docs", "Undated"]) {
    expect(row).not.toContain(title)
  }
})

test("prefers first-party statements and checks the owner on shared repository hosts", () => {
  const github = {
    ...entry,
    vendor: "GitHub",
    statement_hosts: ["updates.project.example"],
    statements: [
      source("https://github.com/others/project", "Third-party statement", "2026-12-03"),
      source("https://updates.project.example/roadmap", "Project roadmap", "2026-04-01"),
    ].map((statement) => ({ ...statement, publisher: "Test Publisher", kind: "roadmap" as const })),
    key_exchange: {
      ...entry.key_exchange,
      sources: [
        source("https://github.com/github-lookalike/project", "Unrelated repository", "2026-12-03"),
        source("https://api.github.com/repos/github/project/releases/latest", "New release", "2026-12-01"),
        source("https://docs.github.com/earlier", "Earlier docs", "2026-06-01"),
      ],
    },
  }
  const row = renderRows([github]).find((line) => line.startsWith("- ✅"))
  expect(row).toContain(
    "[New release](<https://api.github.com/repos/github/project/releases/latest>) · [Project roadmap](<https://updates.project.example/roadmap>) · [Entry]",
  )
  for (const title of ["Third-party statement", "Unrelated repository", "Earlier docs", "example.com/release"]) {
    expect(row).not.toContain(title)
  }
})

test("requires an appended line with the actual status transition", () => {
  const corrected = { ...entry, key_exchange: { ...entry.key_exchange, status: "pq-opt-in" as const } }
  expect(checkStatusChanges([entry], [corrected], [])).toHaveLength(1)
  const row = { type: "status", ecosystem: "npm", id: "test", capability: "key_exchange", from: "pq-default", to: "pq-opt-in" }
  expect(checkStatusChanges([entry], [corrected], [row])).toEqual([])
})

test("round-trips guidance and rejects unsafe endpoint arguments", () => {
  const guided: Entry = {
    ...entry,
    responsibility: "shared",
    responsibility_note: "The service manages the TLS edge. Choose the listener policy.",
    applies_to: "new-only",
    effective: "2026-12-03",
    how_to_check: "Read the listener policy.",
    console_url: "https://console.example.com/listeners",
    docs_url: "https://docs.example.com/listeners",
    docs_title: "Listener policies",
    check: [{ kind: "tls", host: "api.example.com", port: 443 }],
  }
  expect(parseEntry(document(guided)).entry).toEqual(guided)
  for (const host of ["https://api.example.com", "api.example.com;echo", "-bad.example.com"]) {
    expect(() => parseEntry(document(guided, { check: [{ kind: "tls", host, port: 443 }] })))
      .toThrow("expected tls or ssh, a DNS hostname")
  }
  expect(() => parseEntry(document(guided, { responsibility_note: " " })))
    .toThrow("explain which parts")
})

test("needs more info requires a sourced explanation", () => {
  const keys = { ...entry.key_exchange, status: "needs-info" as const }
  expect(() => parseEntry(document({ ...entry, key_exchange: { ...keys, note: "" } })))
    .toThrow("explain what evidence is missing")
  expect(() => parseEntry(document({
    ...entry,
    key_exchange: { ...keys, sources: [], note: "The rollout scope is unclear." },
  }))).toThrow("needs at least one source")
  expect(parseEntry(document({
    ...entry,
    key_exchange: { ...keys, note: "The rollout scope is unclear." },
  })).entry.key_exchange.status).toBe("needs-info")
})

const quoted = { ...entry.key_exchange.sources[0]!, id: "release" }
const peerScope: Scope = {
  id: "tunnel",
  label: "Peer tunnel",
  operation: "peer-session",
  plane: "data",
  roles: ["peer"],
  role_coverage: "complete",
  applies_when: "Two compatible peers",
  claims: [{ role: "peer", capability: "key_exchange", from_capability: "key_exchange", source_refs: ["release"] }],
  requirements: [],
  dependency_review: { key_exchange: "unreviewed", signatures: "unreviewed" },
}
const scoped: Entry = {
  ...entry,
  key_exchange: { ...entry.key_exchange, sources: [quoted] },
  headline_scope: "tunnel",
  scopes: [peerScope],
}

test("retains v2 fields and maps both peers to Client without manufacturing a dependency", () => {
  const result = parseEntry(document(scoped))
  expect(result.entry).toEqual(scoped)
  expect(result.warnings).toEqual([])
  const { cells } = assessCells(result.entry)
  expect(cells.client).toMatchObject({ status: "pq-default", label: "Peer tunnel", source_refs: ["release"] })
  expect(cells.server.status).toBe("not-applicable")
  expect(cells.dependencies.status).toBe("unknown")
  expect(renderRows([result.entry]).join("\n")).toContain("Peer tunnel · Yes / N/A / [Unknown](https://doesitquantum.com/npm/test/#dependencies)")
})

test("only consistent v1 non-crypto entries project Not applicable", () => {
  const na = { ...entry.signatures, status: "not-applicable" } satisfies Entry["signatures"]
  const excluded = { ...entry, uses_public_key_crypto: "no", key_exchange: na, signatures: na } satisfies Entry
  expect(Object.values(assessCells(excluded).cells).map(({ status }) => status)).toEqual(Array(3).fill("not-applicable"))
  expect(Object.values(assessCells({ ...excluded, signatures: entry.signatures }).cells).map(({ status }) => status)).toEqual(Array(3).fill("unknown"))
  expect(assessCells({ ...entry, kind: "server" }).cells.server.status).toBe("unknown")
})

test("rejects missing evidence, duplicate scope and source IDs, and contradictory roles", () => {
  const scope = (override: Partial<Scope>) => document({ ...scoped, scopes: [{ ...peerScope, ...override }] })
  expect(() => parseEntry(scope({ roles: ["peer", "server"] }))).toThrow("contradictory role coverage")
  expect(() => parseEntry(scope({ claims: [{ ...peerScope.claims[0]!, source_refs: ["missing"] }] }))).toThrow("invalid source_refs")
  expect(() => parseEntry(document({ ...scoped, scopes: [peerScope, peerScope] }))).toThrow("unique scope ID")
  expect(() => parseEntry(document({ ...scoped, scope_sources: [quoted] }))).toThrow("unique, stable source IDs")
  expect(() => parseEntry(document({ ...scoped, key_exchange: { ...entry.key_exchange, sources: [{ ...quoted, quote: "" }] } }))).toThrow("quoted HTTPS source")
  expect(() => parseEntry(document({ ...scoped, headline_scope: "missing" }))).toThrow("missing scope")
})

const blockedSupplier = {
  id: "selected-library",
  role: "server",
  capability: "key_exchange",
  group: "tls",
  target: "tool/crypto",
  version_constraint: ">= 3.5",
  applies_when: "Build uses the bundled library",
  feature: "Hybrid key exchange",
  source_refs: ["release"],
  selection: "selected",
  evaluation: { status: "blocked", bound_version: "3.0", note: "The bundled version predates the required group.", source_refs: ["tool/crypto#release"] },
} satisfies Scope["requirements"][number]
const listener: Scope = {
  ...peerScope, id: "listener", label: "HTTPS listener", operation: "tls",
  roles: ["server"], role_source_refs: ["release"], claims: [],
  requirements: [blockedSupplier], dependency_review: { key_exchange: "partial", signatures: "unreviewed" },
}

test("only a documented, selected blocker in an unsatisfied group is waiting on", () => {
  const render = (scope: Scope) => assessAdditionalScopes(parseEntry(document({ ...scoped, scopes: [peerScope, scope] })).entry)[0]?.cells.dependencies
  expect(render(listener)?.waiting_on).toEqual([blockedSupplier])
  const alternative = {
    ...blockedSupplier, id: "other-library", selection: "eligible",
    evaluation: { status: "met", bound_version: "3.5", note: "Offers the required group.", source_refs: ["release"] },
  } satisfies Scope["requirements"][number]
  const withAlternative = render({ ...listener, requirements: [blockedSupplier, alternative] })
  expect(withAlternative?.waiting_on).toEqual([])
  expect(withAlternative?.status).toBe("needs-info")
  expect(() => parseEntry(document({ ...scoped, scopes: [peerScope, {
    ...listener,
    dependency_review: { ...listener.dependency_review, key_exchange: { status: "none", note: "None", source_refs: ["release"] } },
  }] }))).toThrow("review must match the requirements")
})

test("listed-only targets and aliases do not appear in scoped or inherited waiting-on lists", () => {
  const na = { ...entry.signatures, status: "not-applicable" as const }
  const buildOnly: Entry = {
    ...entry, id: "build", ecosystem: "tool", aliases: ["tool/crypto"], registry: "npm/build",
    key_exchange: na, signatures: na,
    applicability: { value: "not-applicable", reason_code: "build-time-only", reason: "Runs at build time." },
  }
  const consumer: Entry = {
    ...scoped, headline_scope: listener.id, scopes: [listener],
  }
  const cells = assessCells(consumer, new Set(["tool/build", "tool/crypto"])).cells
  expect(cells.dependencies.waiting_on).toEqual([])
  expect(cells.dependencies.requirements).toEqual([])
  expect(cells.dependencies.status).not.toBe("not-pq")

  const inherited: Entry = {
    ...consumer, key_exchange: na, signatures: na,
    applicability: { value: "applicable", reason_code: "dependency", reason: "Uses a runtime dependency." },
    scope_sources: [quoted],
    dependencies: [{ target: "npm/build", constraint: "1.0.0", usage: "runtime", source: "https://example.com/registry" }],
  }
  applyDependencyAssessments([inherited, buildOnly])
  expect(inherited.dependency_assessment).toMatchObject({ status: "needs-info", waiting_on: [] })
})

test("shows and exports build dependencies without affecting a consumer's runtime result", () => {
  const source = "https://example.com/manifest/3.0"
  const na = { ...entry.signatures, status: "not-applicable" as const }
  const runtime = { ...entry, id: "runtime", registry: "npm/runtime", latest_known_version: "3.0" }
  const installer: Entry = { ...entry, id: "installer", registry: "npm/installer",
    key_exchange: { ...entry.key_exchange, status: "not-pq" }, latest_known_version: "3.0" }
  const build: DirectDependency = { target: "npm/installer", constraint: "3.0", usage: "runtime", phase: "build", source }
  const consumer: Entry = {
    ...entry, id: "consumer", key_exchange: na, signatures: na,
    applicability: { value: "applicable", reason_code: "dependency", reason: "Uses a runtime and build dependency.", phase: "both" },
    dependencies: [build, { target: "npm/runtime", constraint: "3.0", usage: "runtime", source }],
  }
  const byKey = dependencyIndex([consumer, runtime, installer])
  applyDependencyAssessments([consumer, runtime, installer])
  expect(consumer.dependency_assessment?.status).toBe("pq-default")
  expect(publicEntry(consumer, byKey)).toMatchObject({
    applicability: { phase: "both" },
    dependencies: [{ phase: "build" }, { phase: "runtime" }],
  })
  expect(describeEntry(consumer, byKey)).toContain(`Build, install or development\n      - npm/installer 3.0 · ${source}`)
  const problems: string[] = []
  checkRegistryMetadata({ dependencies: [{ ...build, phase: "install" }] }, problems)
  checkApplicability({ applicability: { value: "not-applicable", reason_code: "no-network-no-public-key",
    reason: "Uses local data.", phase: "build" } }, problems)
  expect(problems).toEqual([
    "dependencies[0].phase: expected runtime, build or both",
    "applicability.phase: expected runtime, build or both on an applicable entry",
  ])
})

test("dependency keys resolve exact ecosystems and evidence and reject cycles", () => {
  const consumer = { ...scoped, scopes: [peerScope, listener] }
  const supplier = { ...scoped, id: "crypto", ecosystem: "tool" }
  const sameBareId = { ...supplier, ecosystem: "npm" }
  const validate = (...entries: Entry[]) =>
    validateRelationships(entries.map((entry) => ({ path: entryFile(entry), entry }))).join("\n")
  expect(validate(consumer, sameBareId)).toContain("missing supplier tool/crypto")
  expect(validate(consumer, supplier, sameBareId)).toBe("")
  expect(validate(consumer, { ...supplier, key_exchange: entry.key_exchange })).toContain("missing supplier source")
  expect(validate(consumer, { ...supplier, scopes: [peerScope, { ...listener, requirements: [{
    ...blockedSupplier, target: "npm/test", evaluation: { ...blockedSupplier.evaluation, source_refs: ["npm/test#release"] },
  }] }] })).toContain("requirement cycle")
})

test("uses the earliest supported release for green and the newest known release for unverified results", () => {
  const latest = { ...entry, latest_known_version: "4.0.0" }
  expect(as_of(latest)).toEqual({ version: "3.0", basis: "earliest-green" })
  expect(as_of({ ...latest, key_exchange: { ...entry.key_exchange, since_version: "2026-12-04" } }))
    .toEqual({ version: null, basis: "unknown" })
  expect(as_of({ ...latest, key_exchange: { ...entry.key_exchange, status: "pq-opt-in" } }))
    .toEqual({ version: "4.0.0", basis: "latest-known" })
  const signing = { ...entry.key_exchange, since_version: "3.2" }
  expect(as_of({ ...latest, signatures: signing })).toEqual({ version: "3.2", basis: "earliest-green" })
})

test("reports unresolved runtime usage and follows a proved blocking dependency version", () => {
  const emptyCapability = { ...entry.signatures, status: "not-applicable" as const }
  const supplier: Entry = {
    ...entry, id: "supplier", latest_known_version: "3.0.0",
    key_exchange: {
      ...entry.key_exchange, since_version: null, status: "not-pq",
      sources: [{ ...entry.key_exchange.sources[0]!, quote: "Version 3.0.0 uses classical key exchange." }],
    },
  }
  const dependent: Entry = {
    ...entry, id: "consumer", schema_version: 3,
    key_exchange: emptyCapability, signatures: emptyCapability,
    applicability: { value: "applicable", reason_code: "dependency", reason: "It uses a runtime dependency for connections." },
    dependencies: [
      { target: "npm/supplier", constraint: "3.0.0", usage: "possible", source: "https://example.com/registry" },
    ],
  }
  applyDependencyAssessments([dependent, supplier])
  expect(dependent.dependency_assessment?.status).toBe("needs-info")
  expect(dependent.dependency_assessment?.waiting_on[0]?.version).toBeNull()

  dependent.dependencies = [
    { target: "npm/supplier", constraint: "3.0.0", usage: "runtime", source: "https://example.com/registry" },
  ]
  applyDependencyAssessments([dependent, supplier])
  const { cells } = assessCells(dependent)
  expect(cells.client.status).toBe("not-applicable")
  expect(cells.server.status).toBe("not-applicable")
  expect(cells.dependencies.status).toBe("not-pq")
  expect(dependent.dependency_assessment?.waiting_on[0]).toMatchObject({
    target: "npm/supplier", version: "3.0.0", url: "https://doesitquantum.com/npm/supplier/",
  })
})

test("rejects duplicate display names across platforms after trimming and folding case", () => {
  const ios = { ...entry, id: "com.example.app", ecosystem: "ios-apps", name: "Test Product" }
  const android = { ...ios, ecosystem: "android-apps", name: "  test product  " }
  const desktop = { ...ios, id: "test-product", ecosystem: "desktop-apps", name: "Test Product for desktop" }
  const items = [ios, android, desktop].map((entry) => ({ entry, path: entryFile(entry) }))

  expect(duplicateDisplayNameProblems(items)).toEqual([
    'Duplicate display name "test product" in catalog/android-apps/com.example.app.md, catalog/ios-apps/com.example.app.md',
  ])
  expect(duplicateDisplayNameProblems([ios, { ...android, name: "Test Product for Android" }, desktop]
    .map((entry) => ({ entry, path: entryFile(entry) })))).toEqual([])
})

test("finds version duplicates, normalized registry coordinates and repeated provider prefixes", () => {
  const candidates: Entry[] = [
    { ...entry, ecosystem: "os", id: "alpine-3-20", name: "Alpine Linux 3.20" },
    { ...entry, ecosystem: "os", id: "alpine-3-24", name: "Alpine Linux 3.24" },
    { ...entry, ecosystem: "go", id: "example.org/test", name: "Example package" },
    { ...entry, ecosystem: "go", id: "example.org/test/v2", name: "example.org/test/v2" },
    { ...entry, ecosystem: "pypi", id: "test_name", name: "One" },
    { ...entry, ecosystem: "pypi", id: "test-name", name: "Two" },
    { ...entry, ecosystem: "cloud", id: "akamai", name: "Akamai delivery", vendor: "Akamai" },
    { ...entry, ecosystem: "cloud", id: "akamai-edge", name: "Akamai edge", parent: "akamai", vendor: "Akamai" },
  ]
  expect(duplicateMatches(candidates.map((entry) => ({ entry, path: entryFile(entry) }))))
    .toEqual([
      { keys: ["cloud/akamai", "cloud/akamai-edge"], rules: ["repeated parent prefix"] },
      { keys: ["go/example.org/test", "go/example.org/test/v2"], rules: ["Go module release family"] },
      { keys: ["os/alpine-3-20", "os/alpine-3-24"], rules: ["normalized product name"] },
      { keys: ["pypi/test-name", "pypi/test_name"], rules: ["registry coordinate"] },
    ])
})

test("bounds curated sections on a 5,000-entry catalog without snapshots", () => {
  const sections = Object.keys(README_BUDGETS)
  const template = sections.map((section) => `## ${section}\n\n<!-- BEGIN GENERATED: ${section} -->\n<!-- END GENERATED: ${section} -->\n`).join("\n")
  const items = Array.from({ length: 5_000 }, (_value, i) => {
    const item: Entry = { ...entry, ecosystem: PACKAGE_ECOSYSTEMS[i % 5]!, id: `package-${i}`,
      name: `Packâge ${i}`, summary: "é".repeat(100) }
    return { entry: item, path: entryFile(item) }
  })
  const rendered = generateReadme(template, items)
  const bytes = (value: string) => new TextEncoder().encode(value).byteLength
  expect(bytes(rendered)).toBeLessThanOrEqual(200_000)
  expect(generateReadme(rendered, items.toReversed())).toBe(rendered)
  const positions = sections.map((section) => rendered.indexOf(`## ${section}`))
  expect(positions).toEqual(positions.toSorted((a, b) => a - b))
  for (const [section, budget] of Object.entries(README_BUDGETS)) {
    const content = rendered.split(`<!-- BEGIN GENERATED: ${section} -->`)[1]!.split(`<!-- END GENERATED: ${section} -->`)[0]!
    expect(bytes(content.trim())).toBeLessThanOrEqual(budget)
  }
  const packages = rendered.split("<!-- BEGIN GENERATED: packages -->")[1]!.split("<!-- END GENERATED: packages -->")[0]!
  const paths = [...packages.matchAll(/\]\((catalog\/[^)]+)\)/g)].map((match) => match[1]!)
  expect(paths).toHaveLength(200)
  const known = new Set(items.map(({ path }) => path))
  expect(paths.every((path) => known.has(path))).toBe(true)
  for (const ecosystem of PACKAGE_ECOSYSTEMS) {
    const count = paths.filter((path) => path.startsWith(`catalog/${ecosystem}/`)).length
    expect(count).toBeGreaterThanOrEqual(20)
    expect(count).toBeLessThanOrEqual(60)
  }
})

test("uses the latest ranking snapshot and weights distinct reverse dependencies within three edges", () => {
  const items: Entry[] = ["base", "one", "two", "three", "four", "inferred"].map((id) => ({ ...entry, id }))
  const link = (from: number, to: number, basis: DirectDependency["basis"]) => {
    items[from]!.dependencies = [{ target: `npm/${items[to]!.id}`, constraint: "*", usage: "runtime",
      source: "https://example.com/manifest.json", basis }]
  }
  link(1, 0, "declared")
  link(2, 1, "bundled-observed")
  link(3, 2, "declared")
  link(4, 3, "declared")
  link(5, 0, "inferred")
  const snapshots = [
    { path: "registries/npm/2026-12-08.json", items: [{ rank: 1, name: "one" }] },
    { path: "registries/npm/2026-12-09.json", items: [{ rank: 1, name: "base" }, { rank: 2, name: "one" }] },
  ]
  const scores = scoreImportance(items, { snapshots, criticality: [{ key: "npm/one", tier: 0.5, reason: "Taken in review." }] })
  expect(scores.get("npm/base")).toEqual({ pop: 1, deps: 1, crit: 0, score: 0.8 })
  const deps = Math.log2(4) / Math.log2(4.5)
  expect(scores.get("npm/one")).toEqual({ pop: 0.5, deps, crit: 0.5, score: 0.45 * 0.5 + 0.35 * deps + 0.20 * 0.5 })
  expect(scoreImportance(items, { snapshots: snapshots.toReversed() }).get("npm/base")).toEqual(scores.get("npm/base"))
})

test("accepts an explicitly sourced local-only exception and rejects an uncited exception", () => {
  const base = { ...entry, schema_version: 3 as const, description: null, description_source: null,
    latest_known_version: null, latest_known_version_source: null, latest_known_version_checked: null,
    aliases: [], status_changed: "2026-12-09", uses_public_key_crypto: "no" as const,
    applicability: { value: "not-applicable" as const, reason_code: "local-only" as const,
      reason: "The default debugger listens on loopback and uses plaintext." } }
  const capability = { status: "not-applicable" as const, since_version: null, algorithm: null, note: "", sources: [] }
  expect(() => parseEntry(document({ ...base, key_exchange: capability, signatures: capability }))).toThrow("cite a source")
  const sources = [{ url: "https://example.com/debugger", title: "Debugger documentation", accessed: "2026-12-09",
    published: null, quote: "The default plaintext listener binds to 127.0.0.1." }]
  expect(parseEntry(document({ ...base, key_exchange: { ...capability, sources }, signatures: capability }))
    .entry.applicability?.reason_code).toBe("local-only")
})

test("uses matching app distributions and the worst platform finding for the headline", () => {
  const version = { ...entry, schema_version: 3 as const, description: null, description_source: null,
    latest_known_version: null, latest_known_version_source: null, latest_known_version_checked: null,
    aliases: [], status_changed: "2026-12-09", id: "example-desktop", ecosystem: "desktop-apps", kind: "app" as const,
    applicability: { value: "applicable" as const, reason_code: "direct" as const, reason: "It makes secure network connections." },
    registry: "winget/Vendor.Example",
    distributions: [
      { platform: "windows" as const, store: "winget" as const, id: "Vendor.Example", url: "https://example.com/windows" },
      { platform: "macos" as const, store: "mac-app-store" as const, id: "123", url: "https://example.com/macos" },
    ],
    key_exchange: {
      ...entry.key_exchange,
      sources: [
        { ...entry.key_exchange.sources[0]!, id: "mac-evidence", platforms: ["macos" as const] },
        { ...entry.key_exchange.sources[0]!, id: "win-evidence", platforms: ["windows" as const], quote: "Uses X25519." },
      ],
      platform_evidence: [
        { platform: "macos" as const, status: "pq-default" as const, note: "The Mac build uses ML-KEM.", source_refs: ["mac-evidence"] },
        { platform: "windows" as const, status: "not-pq" as const, note: "The Windows build uses X25519.", source_refs: ["win-evidence"] },
      ],
    },
  }
  expect(() => parseEntry(document(version))).toThrow("expected worst platform status not-pq")
  expect(() => parseEntry(document({ ...version, registry: "winget/Vendor.Other" }))).toThrow("must match a distribution")
  const valid = { ...version, key_exchange: { ...version.key_exchange, status: "not-pq" as const, note: "Windows uses X25519." } }
  const parsed = parseEntry(document(valid)).entry
  expect(parsed.distributions).toEqual(version.distributions)
  expect(parsed.key_exchange.platform_evidence).toEqual(version.key_exchange.platform_evidence)
  expect(publicEntry(parsed, dependencyIndex([parsed])).overall_status).toBe("not-pq")

  const other = { ...parsed, id: "example-copy", name: "Different label", registry: "mac-app-store/123" }
  expect(duplicateMatches([parsed, other].map((item) => ({ entry: item, path: entryFile(item) }))))
    .toContainEqual({ keys: ["desktop-apps/example-copy", "desktop-apps/example-desktop"], rules: ["distribution identifier"] })
})
