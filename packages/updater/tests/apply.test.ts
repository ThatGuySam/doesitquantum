import { expect, test } from "bun:test"
import { cpSync, mkdtempSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { parseEntryFields } from "../../../scripts/entry-text"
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
