import { expect, test } from "bun:test"
import { execFileSync } from "node:child_process"
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { checkChangelog } from "../scripts/changelog"
import { parseEntryFields } from "../scripts/markdown"

const log = '{"date":"2026-12-01","type":"added","ecosystem":"npm","id":"sample","summary":"Fixture added."}\n'
const row = '{"date":"2026-12-02","type":"status","ecosystem":"npm","id":"sample","capability":"signatures","from":"unknown","to":"not-applicable","summary":"Fixture corrected."}\n'

function item(status: "not-applicable" | "unknown", parent: string | null = null) {
  const empty = { status: "unknown", algorithm: null, since_version: null, note: "", sources: [] }
  const text = `---\n${JSON.stringify({
    schema_version: 1, name: "Fixture café", ecosystem: "npm", id: "sample", kind: "package",
    vendor: null, parent, uses_public_key_crypto: "indirect", key_exchange: empty, signatures: { ...empty, status },
    summary: "An example with non-ASCII text.", last_verified: "2026-12-01", confidence: "unverified",
  })}\n---\n\nFixture café.\n`
  return { path: parent ? "catalog/npm/vendor/sample.md" : "catalog/npm/sample.md", text, entry: parseEntryFields(text).entry }
}

test("checks the parsed snapshot against Git, including moves, without relying on the worktree diff", () => {
  const root = mkdtempSync(join(tmpdir(), "diq-changelog-"))
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_")))
  const git = (...args: string[]) => execFileSync("git", ["-c", "user.name=Fixture", "-c", "user.email=fixture@example.org",
    "-c", "commit.gpgsign=false", ...args], { cwd: root, encoding: "utf8", env }).trim()
  try {
    const original = item("unknown")
    git("init", "-q")
    mkdirSync(join(root, "catalog/npm"), { recursive: true })
    const file = join(root, "changelog.jsonl")
    writeFileSync(file, log)
    writeFileSync(join(root, original.path), original.text)
    git("add", "--", original.path, "changelog.jsonl")
    git("commit", "-qm", "fixture")
    const base = git("rev-parse", "HEAD")
    expect(() => checkChangelog(root, [original], base)).not.toThrow()
    for (const next of [item("not-applicable"), item("not-applicable", "vendor")]) {
      expect(() => checkChangelog(root, [next], base)).toThrow("npm/sample signatures")
      writeFileSync(file, log + row)
      expect(() => checkChangelog(root, [next], base)).not.toThrow()
      writeFileSync(file, log)
    }
    writeFileSync(file, row)
    expect(() => checkChangelog(root, [original], base)).toThrow("append-only")
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})
