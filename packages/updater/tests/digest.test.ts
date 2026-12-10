import { expect, test } from "bun:test"
import { applyChange, digestChanges, digestRange, generateDigest, readChange } from "../src/core"
import { TLS_GROUPS, TLS_PROFILES } from "../../cli/src/tls-hello"
import type { Entry } from "../../../scripts/schema"

const earlier = "2026-12-10T01:00:00.000Z"
const endUtc = "2026-12-11T01:00:00.000Z"
const statusSource = "https://example.com/transport?q=1&mode=pq"
const key = "npm/@fixture/transport"
const jsonl = (rows: unknown[]) => rows.map((row) => JSON.stringify(row)).join("\n") + "\n"
const base = { ecosystem: "npm", id: "@fixture/transport", date: "2026-12-11", recorded_at: endUtc }
const flag = {
  id: "0011223344556677", key, capability: "key_exchange", state: "open", opened: "2026-12-11", opened_at: endUtc,
  method: "observe:tls", kind: "handshake-contradicts", severity: "review", signal: "tls",
  observed: "x25519", entry_status: "pq-default", summary: "Classical group selected",
  evidence: [{ url: statusSource, retrieved_at: endUtc }],
}
const oldChange = { ecosystem: "npm", id: "old", date: "2026-12-10", type: "added", summary: "Already published" }
const input = {
  ...digestRange("24h", Date.parse(endUtc)),
  changelog: jsonl([
    oldChange,
    { ...base, type: "added", summary: "Cataloged transport" },
    { ...base, ecosystem: "pypi", id: "new", type: "added", summary: "Cataloged Python package" },
    { ...base, type: "status", capability: "key_exchange", from: "unknown", to: "pq-default",
      source: statusSource, summary: "Confirmed with <script> evidence." },
    ...Array.from({ length: 6 }, (_, index) => ({
      ...base, id: `version-${index}`, type: "corrected", summary: `Version bump ${index}`,
      field: "latest_known_version",
    })),
    { ...base, type: "corrected", summary: "Clarified source" },
  ]),
  flags: jsonl([flag, { ...flag, state: "resolved", method: "agent: review", reason: "Clarified by vendor" }]),
  observations: [jsonl([{
    host: "example.com", sni: "example.com", port: 443, ip: null, probe: "preference",
    offered_groups: TLS_PROFILES.preference.map((group) => TLS_GROUPS[group]),
    outcome: "server-hello:X25519", tls_version: "1.3", observed_at: endUtc,
    implementation: "ts-raw@test", vantage: "test", entries: [key],
  }])],
  catalog: [{ key, path: "catalog/npm/@fixture/transport.md", entry: { name: "Transport <fixture>" } as Entry }],
  scores: new Map([["npm/version-5", 50]]),
  published: new Map([[JSON.stringify(oldChange), Date.parse(earlier)]]),
}

test("renders a repeatable UTC digest with linked status changes first", () => {
  const result = generateDigest(input)
  expect(result).toEqual(generateDigest(input))
  expect(result.counts).toEqual({ status: 1, flags: 1, added: 2, versions: 6, corrections: 1, removed: 0, observations: 1 })
  expect(result.markdown.indexOf("## Status changes")).toBeLessThan(result.markdown.indexOf("## Counts"))
  expect(result.markdown).toContain("[Source](" + statusSource + ")")
  expect(result.markdown).toContain("https://doesitquantum.com/npm/%40fixture/transport/")
  expect(result.markdown).toContain("pypi: 1")
  expect(result.markdown).toContain("Version bumps (6)")
  expect(result.markdown.indexOf("Version bump 5")).toBeLessThan(result.markdown.indexOf("Version bump 0"))
  expect(result.markdown).not.toContain("Version bump 4")
  expect(result.markdown).not.toContain("Already published")
  expect(result.text).toContain("unknown → pq-default")
  expect(result.text).toContain(`Source (${statusSource})`)
  expect(result.html).toContain("Transport &lt;fixture&gt;")
  expect(result.html).toContain("q=1&amp;mode=pq")
  expect(result.html).not.toContain("<script>")
  expect(result.html).toContain("server-hello:X25519")
})

test("applies generated digest paths idempotently and guards stale or misdated output", () => {
  const digest = generateDigest(input)
  const [latest, dated] = digestChanges(digest.markdown).map((change) => readChange(JSON.stringify(change)))
  if (latest?.op !== "write-file" || dated?.op !== "write-file") throw new Error("Expected both digest proposals")
  expect(dated.path).toBe("docs/digest/2026-12-11.md")
  expect(applyChange(undefined, latest)).toEqual({ state: "changed", text: digest.markdown })
  expect(applyChange(digest.markdown, latest)).toEqual({ state: "unchanged" })
  const later = generateDigest({ ...input, end: input.end + 3600_000 }).markdown
  expect(applyChange(later, latest)).toEqual({ state: "unchanged" })
  expect(() => applyChange(undefined, { ...dated, path: "docs/digest/2026-12-10.md" })).toThrow("UTC window end")
  expect(() => applyChange(undefined, { ...latest, method: "agent: review" })).toThrow()
  expect(() => digestRange("0h", input.end)).toThrow()
})

test("uses the UTC date for a legacy record without a publication receipt", () => {
  const fallback = generateDigest({ ...input, published: undefined, start: Date.parse("2026-12-09T23:00:00Z") })
  expect(fallback.counts.added).toBe(3)
  expect(fallback.markdown).toContain("interpreted as midnight")
})

test("recognizes legacy version-only notes and keeps declaration corrections distinct", () => {
  const result = generateDigest({ ...input, changelog: jsonl([
    { ...base, type: "corrected", summary: "Record curl-8_24_0." },
    { ...base, type: "corrected", summary: "Record DROPBEAR_2026.95." },
    { ...base, type: "corrected", summary: "Record declared dependencies for v1.2.3." },
  ]) })
  expect(result.counts).toMatchObject({ versions: 2, corrections: 1 })
})

test("skips low-priority apps and obsolete app links while reporting removals", () => {
  const result = generateDigest({ ...input, catalog: [{ key: "ios-apps/low", path: "catalog/ios-apps/low.md",
    entry: { name: "Low priority", priority: "low" } as Entry }], changelog: jsonl([
    { ...base, ecosystem: "ios-apps", id: "low", type: "added", summary: "Add low-priority app" },
    { ...base, ecosystem: "ios-apps", id: "obsolete", type: "added", summary: "Add obsolete app" },
    { ...base, ecosystem: "ios-apps", id: "obsolete", type: "removed", summary: "Retire obsolete app" },
  ]) })
  expect(result.counts).toMatchObject({ added: 0, removed: 1 })
  expect(result.markdown).toContain("Retire obsolete app")
  expect(result.markdown).not.toContain("https://doesitquantum.com/ios-apps/obsolete/")
})

test("escapes Markdown syntax and prevents bare links from the catalog text", () => {
  const result = generateDigest({ ...input, changelog: jsonl([{
    ...base, type: "corrected", field: "latest_known_version",
    summary: "# Example ![image] ~strike~ https://example.com www.example.com",
  }]) })
  expect(result.markdown).toContain("\\# Example \\!\\[image\\] \\~strike\\~ https:\u200b//example.com www\u200b.example.com")
})
