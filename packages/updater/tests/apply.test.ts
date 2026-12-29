import { expect, test } from "bun:test"
import { cpSync, existsSync, mkdtempSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { generatedEntrySections, parseEntryFields } from "../../../scripts/entry-text"
import { applyJsonl } from "../src/local"
import { appendChangelog, changelogLine } from "../src/core/changelog"
import { encodeChanges } from "../src/core/types"

const date = "2026-12-09"
const path = "catalog/npm/axios.md"
const legacy = readFileSync(new URL(`./fixtures/${path}`, import.meta.url), "utf8")
const fixture = readFileSync(new URL("./fixtures/apply.jsonl", import.meta.url), "utf8")
const evidence = [{ url: "https://registry.npmjs.org/axios/latest", retrieved_at: `${date}T20:14:03Z` }]

function withCatalog(check: (root: string) => void) {
  const root = mkdtempSync(join(tmpdir(), "diq-updater-"))
  try {
    cpSync(new URL("./fixtures/catalog", import.meta.url), join(root, "catalog"), { recursive: true })
    mkdirSync(join(root, "scripts"))
    writeFileSync(join(root, "scripts/duplicate-allowlist.json"), "{}\n")
    check(root)
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
}

test("dry-runs and applies fixture JSONL with per-change validation and safe retries", () => withCatalog((root) => {
  const dry = applyJsonl(root, fixture, { date, dryRun: true })
  expect(dry.results.map(({ status, reason }) => [status, reason])).toEqual([
    ["applied", undefined], ["skipped", "stale"], ["skipped", expect.stringContaining("description")],
    ["skipped", expect.stringContaining("not editable")], ["applied", undefined],
  ])
  expect(readFileSync(join(root, path), "utf8")).toBe(legacy)
  const result = applyJsonl(root, fixture, { date, dryRun: false })
  expect(result.files).toEqual([path, "changelog.jsonl", `lists/registries/npm/${date}.json`])
  expect(result.results).toEqual(dry.results)
  const savedText = readFileSync(join(root, path), "utf8")
  const savedLog = readFileSync(join(root, "changelog.jsonl"), "utf8")
  expect(parseEntryFields(savedText).entry.latest_known_version).toBe("1.22.1")
  expect(savedText.slice(savedText.indexOf("\n---\n"))).toBe(legacy.slice(legacy.indexOf("\n---\n")))
  expect(savedLog.trim().split("\n")).toHaveLength(1)
  const retry = applyJsonl(root, fixture, { date, dryRun: false })
  expect(retry.files).toEqual([])
  expect(readFileSync(join(root, path), "utf8")).toBe(savedText)
  expect(readFileSync(join(root, "changelog.jsonl"), "utf8")).toBe(savedLog)
}))

test("keeps an independent change when a proposed entry introduces a duplicate", () => withCatalog((root) => {
  const original = parseEntryFields(legacy).entry
  const proposed = { ...original, id: "other-axios", ecosystem: "pypi", registry: "pypi/other-axios" }
  const duplicate = encodeChanges([{
    op: "add-entry", key: "pypi/other-axios", path: "catalog/pypi/other-axios.md", entry: proposed,
    method: "agent:test duplicate", evidence, changelog: { type: "added", summary: "Add from fixture." },
  }])
  const result = applyJsonl(root, duplicate + fixture, { date, dryRun: false })
  expect(result.results[0]).toMatchObject({ status: "skipped", reason: expect.stringContaining("possible duplicate"), review: true })
  expect(result.results[1]?.status).toBe("applied")
  expect(result.files).not.toContain("catalog/pypi/other-axios.md")
}))

test("applies a rename that makes a duplicate exception obsolete", () => withCatalog((root) => {
  const other = "catalog/pypi/axios.md"
  mkdirSync(join(root, "catalog/pypi"))
  writeFileSync(join(root, other), legacy.replace(/^ecosystem:.*$/m, "ecosystem: pypi")
    .replace(/^registry:.*$/m, "registry: pypi/axios"))
  writeFileSync(join(root, "scripts/duplicate-allowlist.json"), JSON.stringify({
    "npm/axios pypi/axios": "Independent registry packages.",
  }))

  const change = { op: "set", key: "npm/axios", path, method: "agent:qualify display name", evidence,
    fields: { name: "Axios (npm)" } }
  const result = applyJsonl(root, JSON.stringify(change), { date, dryRun: false })

  expect(result.results[0]).toMatchObject({ status: "applied" })
  expect(parseEntryFields(readFileSync(join(root, path), "utf8")).entry.name).toBe("Axios (npm)")
}))

test("matches missing expect fields against null and preserves unrelated YAML bytes", () => withCatalog((root) => {
  const original = legacy.replace(/^summary:.*$/m, "summary: >-\n  This paragraph has deliberately\n  wrapped lines.")
  writeFileSync(join(root, path), original)
  const change = { op: "set", key: "npm/axios", path, method: "fixture", evidence,
    expect: { missing_key: null }, fields: { latest_known_version: "1.22.1" } }
  const result = applyJsonl(root, JSON.stringify(change), { date, dryRun: false })
  expect(result.results[0]?.status).toBe("applied")
  const saved = readFileSync(join(root, path), "utf8")
  expect(saved).toBe(original.replace(/^latest_known_version: 1\.22\.0$/m, "latest_known_version: 1.22.1"))
}))

test("updates agent prose and regenerates official statements idempotently", () => withCatalog((root) => {
  const statement = { url: evidence[0]!.url, title: "Release announcement", publisher: "Axios",
    kind: "release-notes", quote: "A recorded release announcement.", accessed: date, published: date }
  const change = { op: "set", key: "npm/axios", path, method: "agent:review entry", evidence,
    body: "Updated Markdown.", fields: { statements: [statement], statement_hosts: ["registry.npmjs.org"] } }
  const before = applyJsonl(root, JSON.stringify({ ...change, method: "fixture" }), { date, dryRun: true })
  expect(before.results[0]?.reason).toContain("agent method")
  const report = applyJsonl(root, JSON.stringify(change), { date, dryRun: false })
  expect(report.results[0]).toMatchObject({ status: "applied" })
  const content = readFileSync(join(root, path), "utf8")
  expect(content).toContain("Updated Markdown.\n\n## Official statements\n\n- [Release announcement]")
  const body = content.slice(content.indexOf("Updated Markdown.")).trim()
  const replay = { ...change, body: body.replaceAll("\n", "\r\n") }
  expect(applyJsonl(root, JSON.stringify(replay), { date, dryRun: false }).files).toEqual([])
  const conflict = { ...change, body: body.replace("Release announcement", "Different source") }
  const refused = applyJsonl(root, JSON.stringify(conflict), { date, dryRun: false })
  expect(refused.results[0]?.reason).toContain("conflicting Official statements")
  expect(readFileSync(join(root, path), "utf8")).toBe(content)
  expect(applyJsonl(root, JSON.stringify(change), { date, dryRun: false }).files).toEqual([])
}))

test("writes one generated footer on additions and refuses edited credits", () => withCatalog((root) => {
  const entry = {
    ...parseEntryFields(legacy).entry, id: "footer-fixture", registry: "npm/footer-fixture", name: "Footer fixture",
    statement_hosts: ["registry.npmjs.org"],
    statements: [{ url: evidence[0]!.url, title: "Release", publisher: "Fixture", kind: "release-notes" as const,
      quote: "Example announcement.", accessed: date, published: date }],
    list_credits: { tracker: {
      name: "Example Tracker", publisher: "Example Publisher", url: "https://tracker.example/list",
      license: "CC BY 4.0", license_url: "https://creativecommons.org/licenses/by/4.0/",
      terms_url: "https://tracker.example/terms", notice: "Fixture notice",
      snapshot: { url: "https://tracker.example/archive", date, sha256: "0".repeat(64) },
      record: { key: "fixture", scope: "Fixture listing", observed: date, accessed: date,
        method: "Recorded fixture", normalization: "Parsed rank as an integer", fields: { rank: 1 } },
    } },
  }
  const footer = generatedEntrySections(entry)
  const change = { op: "add-entry", key: entry.registry, path: "catalog/npm/footer-fixture.md", entry,
    body: `My notes.${footer}${footer}`, method: "agent:review addition", evidence,
    changelog: { type: "added", summary: "Add fixture." } }
  const conflict = { ...change, body: change.body.replace("Fixture notice", "Conflicting notice") }
  const report = applyJsonl(root, JSON.stringify(conflict), { date, dryRun: false })
  expect(report.results[0]?.reason).toContain("conflicting List credits")
  expect(report.files).toEqual([])
  expect(applyJsonl(root, JSON.stringify(change), { date, dryRun: false }).results[0]?.status).toBe("applied")
  const saved = readFileSync(join(root, change.path), "utf8")
  expect(saved.slice(saved.indexOf("My notes."))).toBe(`My notes.${footer}\n`)
  const edit = { op: "set", key: change.key, path: change.path, method: change.method, evidence,
    fields: { statements: [{ ...entry.statements[0], title: "Revised release" }] } }
  expect(applyJsonl(root, JSON.stringify(edit), { date, dryRun: false }).results[0]?.status).toBe("applied")
  const updated = readFileSync(join(root, change.path), "utf8")
  expect(updated.slice(updated.indexOf("My notes."))).toBe(`My notes.${footer.replace("[Release]", "[Revised release]")}\n`)
}))

test("preserves literal code in new and edited quotations without Git whitespace errors", () => withCatalog((root) => {
  const original = parseEntryFields(legacy).entry
  const quote = "if ok {\n\tcall()  \n}\n"
  const key_exchange = { ...original.key_exchange, sources: [{ ...original.key_exchange.sources[0]!, quote }] }
  const entry = { ...original, id: "code-example", name: "Code fixture", registry: "npm/code-example", key_exchange }
  const add = { op: "add-entry", key: entry.registry, path: "catalog/npm/code-example.md", entry,
    method: "agent:source fixture", evidence, changelog: { type: "added", summary: "Add code example." } }
  const edit = { op: "set", key: "npm/axios", path, method: "agent:source fixture", evidence, fields: { key_exchange } }
  for (const change of [add, edit]) {
    const line = JSON.stringify(change)
    expect(applyJsonl(root, line, { date, dryRun: false }).results[0]?.status).toBe("applied")
    const text = readFileSync(join(root, change.path), "utf8")
    expect(text).not.toMatch(/^ +\t|[ \t]+$/m)
    expect(parseEntryFields(text).entry.key_exchange.sources[0]?.quote).toBe(quote)
    expect(applyJsonl(root, line, { date, dryRun: false }).files).toEqual([])
  }
}))

test("applies a new entry once and de-duplicates sorted log rows", () => withCatalog((root) => {
  const original = parseEntryFields(legacy).entry
  const entry = { ...original, id: "new-fixture", name: "Distinct fixture", registry: "npm/new-fixture" }
  const note = { type: "added", summary: "Add test fixture." } as const
  const change = encodeChanges([{
    op: "add-entry", key: "npm/new-fixture", path: "catalog/npm/new-fixture.md", entry,
    method: "fixture", evidence, changelog: note,
  }])
  const first = applyJsonl(root, change, { date, dryRun: false })
  expect(first.files).toEqual(["catalog/npm/new-fixture.md", "changelog.jsonl"])
  expect(applyJsonl(root, change, { date, dryRun: false }).results[0]?.reason).toBe("exists")
  const log = readFileSync(join(root, "changelog.jsonl"), "utf8")
  expect(appendChangelog(log, [changelogLine(date, entry, note)])).toBe(log)
}))

test("rejects path traversal and symlink destinations", () => withCatalog((root) => {
  symlinkSync(join(root, "catalog"), join(root, "lists"))
  const changes = encodeChanges(["lists/../2026-12-09.json", `lists/registries/npm/${date}.json`].map((path) => ({
    op: "write-file", key: "npm/rankings", path, content: "{}\n", method: "fixture", evidence,
  })))
  const report = applyJsonl(root, changes, { date, dryRun: false })
  expect(report.results.map(({ status }) => status)).toEqual(["skipped", "skipped"])
  expect(report.files).toEqual([])
}))

test("guards removal and applies it only when surviving entries drop their dependency", () => withCatalog((root) => {
  const consumerKey = "npm/fixture-consumer"
  const consumerPath = `catalog/${consumerKey}.md`
  const original = parseEntryFields(legacy).entry
  const dependencies = [{ target: "npm/axios", constraint: "^1.22.0", source: evidence[0]!.url, usage: "runtime" as const }]
  const archived = { version: "1.0.0", released: null, source: evidence[0]!.url, key_exchange: original.key_exchange,
    signatures: original.signatures, summary: "An older version of the fixture.", dependencies }
  const entry = { ...original, id: "fixture-consumer", name: "Fixture consumer", registry: consumerKey,
    dependencies, versions: [archived] }
  const add = encodeChanges([{ op: "add-entry", key: consumerKey, path: consumerPath, entry, method: "fixture", evidence,
    changelog: { type: "added", summary: "Add dependency fixture." } }])
  expect(applyJsonl(root, add, { date, dryRun: false }).results[0]?.status).toBe("applied")
  const key = "npm/axios"
  const remove = { op: "remove-entry", key, path, expect: { key }, reason: "Retire the fixture.",
    method: "agent:review fixtures", evidence } as const
  for (const change of [{ ...remove, method: "fixture" }, { ...remove, expect: undefined }, { ...remove, reason: " " }]) {
    expect(applyJsonl(root, JSON.stringify(change), { date, dryRun: false }).results[0]?.reason).toContain("Removal requires")
  }
  const mismatched = { ...remove, key: consumerKey, expect: { key: consumerKey } }
  expect(applyJsonl(root, JSON.stringify(mismatched), { date, dryRun: false }).results[0]?.reason).toBe("stale")
  expect(applyJsonl(root, JSON.stringify(remove), { date, dryRun: false }).results[0]?.reason).toContain("fixture-consumer depends on npm/axios")
  const clearCurrent = { op: "set", key: consumerKey, path: consumerPath,
    fields: { dependencies: [] }, method: "agent:review fixtures", evidence } as const
  const stillReferenced = applyJsonl(root, encodeChanges([remove, clearCurrent]), { date, dryRun: true })
  expect(stillReferenced.results[0]?.reason).toContain("fixture-consumer depends on npm/axios")
  const batch = encodeChanges([remove, { ...clearCurrent,
    fields: { dependencies: [], versions: [{ ...archived, dependencies: [] }] } }])
  const preview = applyJsonl(root, batch, { date, dryRun: true })
  expect(preview.results.map(({ status }) => status)).toEqual(["applied", "applied"])
  expect(readFileSync(join(root, path), "utf8")).toBe(legacy)
  expect(applyJsonl(root, batch, { date, dryRun: false }).results).toEqual(preview.results)
  expect(existsSync(join(root, path))).toBe(false)
  expect(parseEntryFields(readFileSync(join(root, consumerPath), "utf8")).entry.dependencies).toEqual([])
  const log = readFileSync(join(root, "changelog.jsonl"), "utf8")
  expect(JSON.parse(log.trim().split("\n").at(-1)!)).toMatchObject({ type: "removed", ecosystem: "npm", id: "axios", summary: remove.reason })
  expect(applyJsonl(root, batch, { date, dryRun: false }).files).toEqual([])
  expect(readFileSync(join(root, "changelog.jsonl"), "utf8")).toBe(log)
}))

test("reclassifies a machine-classified dev server and logs both transitions", () => withCatalog((root) => {
  const original = parseEntryFields(legacy).entry
  const id = "vite"
  const key = `npm/${id}`
  const path = `catalog/${key}.md`
  const source = original.description_source!
  const status = "not-applicable" as const
  const capability = { status, algorithm: null, since_version: null, note: "", sources: [] }
  const entry = { ...original, id, name: "Vite", registry: key, confidence: "unverified" as const,
    applicability: { value: "not-applicable" as const, reason_code: "build-time-only" as const,
      reason: "Registry metadata identifies a build or testing tool." },
    key_exchange: capability, signatures: capability, uses_public_key_crypto: "no" as const }
  const proposal = encodeChanges([{ op: "add-entry", key, path, method: "fixture", evidence, entry,
    changelog: { type: "added", summary: "Add the Vite fixture." } }])
  expect(applyJsonl(root, proposal, { date, dryRun: false }).results[0]?.status).toBe("applied")
  const jsonl = encodeChanges([{
    op: "revoke", rule: "dev-tool-network", key, path, capability: "key_exchange", method: "classifier:dev-tool-network",
    evidence: [{ url: source, retrieved_at: evidence[0]!.retrieved_at }],
    flag: { kind: "classification-changed", signal: "dev-tool-network", severity: "review",
      observed: "developer tool requires network review", entry_status: status, summary: "Review the developer tool's network use." },
  }])
  const report = applyJsonl(root, jsonl, { date, dryRun: false })
  expect(report.results[0]).toMatchObject({ status: "applied" })
  const changed = parseEntryFields(readFileSync(join(root, path), "utf8")).entry
  expect(changed.applicability).toMatchObject({ value: "applicable", reason_code: "unreviewed" })
  expect([changed.key_exchange.status, changed.signatures.status]).toEqual(["unknown", "unknown"])
  for (const file of ["flags.jsonl", "changelog.jsonl"]) {
    const transitions = readFileSync(join(root, file), "utf8").trim().split("\n").map((line) => JSON.parse(line))
      .filter(({ method }) => method === "auto-revoke:dev-tool-network")
    expect(transitions.map(({ capability }) => capability).sort()).toEqual(["key_exchange", "signatures"])
    expect(transitions.every(({ from, to }) => from === "not-applicable" && to === "unknown")).toBe(true)
  }
  expect(applyJsonl(root, jsonl, { date, dryRun: false }).files).toEqual([])
}))
