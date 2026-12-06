import { expect, test } from "bun:test"
import { parseEntry, renderListCredits } from "../scripts/markdown"
import { generateReadme } from "../scripts/readme"

const credit = {
  name: "Example Tracker",
  publisher: "Example Publisher",
  url: "https://tracker.example/list",
  license: "CC BY 4.0",
  license_url: "https://creativecommons.org/licenses/by/4.0/",
  terms_url: "https://tracker.example/terms",
  notice: "Example Tracker copyright notice",
  snapshot: {
    url: "https://tracker.example/archive/2026-12-05.csv",
    date: "2026-12-05",
    sha256: "0".repeat(64),
  },
  record: {
    key: "api.example",
    scope: "TLS key exchange on port 443",
    observed: "2026-12-04",
    accessed: "2026-12-06",
    method: "Handshake fixture",
    normalization: "Parsed rank as an integer",
    fields: { rank: 1, stale: "", group: "X25519" },
  },
}

const empty = { status: "unknown", since_version: null, algorithm: null, note: "", sources: [] }
const entry = {
  schema_version: 1,
  id: "tracker-fixture",
  ecosystem: "cloud",
  name: "Tracker fixture",
  kind: "cloud-service",
  vendor: null,
  parent: null,
  uses_public_key_crypto: "yes",
  key_exchange: empty,
  signatures: empty,
  summary: "A scoped TLS evidence fixture.",
  last_verified: "2026-12-03",
  confidence: "primary",
}

function document(extra: Record<string, unknown> = {}) {
  return `---
${JSON.stringify({ ...entry, ...extra })}
---
`
}

test("Markdown preserves list credits and still accepts entries without credits", () => {
  expect(parseEntry(document()).entry.list_credits).toBeUndefined()
  const listCredits = { tracker: credit }
  const parsed = parseEntry(document({ list_credits: listCredits }))
  expect(parsed.warnings).toEqual([])
  expect(parsed.entry.list_credits).toEqual(listCredits)
})

test("Markdown rejects malformed list credits", () => {
  for (const [listCredits, problem] of [
    [{}, "list_credits: expected at least one credit"],
    [{ tracker: { ...credit, notice: "" } }, "list_credits.tracker.notice"],
    [{ tracker: { ...credit, license_url: "http://tracker.example" } }, "list_credits.tracker.license_url"],
    [{ tracker: { ...credit, record: { ...credit.record, fields: {} } } }, "list_credits.tracker.record.fields"],
    [{ tracker: { ...credit, snapshot: { ...credit.snapshot, date: "2026-12-03" } } }, "list_credits.tracker.snapshot.date"],
    [{ tracker: { ...credit, snapshot: { ...credit.snapshot, date: "2026-12-07" } } }, "list_credits.tracker.snapshot.date"],
  ] as const) {
    expect(() => parseEntry(document({ list_credits: listCredits }))).toThrow(problem)
  }
})

test("generated Markdown keeps the attribution on the credited entry", () => {
  const listCredits = { tracker: credit }
  const parsed = parseEntry(document({ list_credits: listCredits })).entry
  const readme = generateReadme(
    "<!-- BEGIN GENERATED CATALOG -->\n<!-- END GENERATED CATALOG -->",
    [{ entry: parsed, path: "catalog/cloud/tracker-fixture.md" }],
  )
  const row = readme.split("\n").find((line) => line.startsWith("- ") && line.includes(parsed.name))
  const body = renderListCredits(listCredits)
  for (const markdown of [row, body]) {
    expect(markdown).toContain(`[${credit.name}](<${credit.url}>)`)
    expect(markdown).toContain(`[${credit.license}](<${credit.license_url}>)`)
    expect(markdown).toContain(`[Snapshot ${credit.snapshot.date}](<${credit.snapshot.url}>)`)
    expect(markdown).toContain(`[Publisher terms](<${credit.terms_url}>)`)
    expect(markdown).toContain(credit.notice)
    expect(markdown).toContain(credit.record.normalization)
  }
})
