import { expect, test } from "bun:test"
import { parseEntry, renderStatements } from "../scripts/markdown"
import type { Statement } from "../scripts/schema"

const roadmap: Statement = {
  title: "Migration [roadmap]",
  url: "https://docs.example.com/roadmap",
  published: "2026-10-01",
  accessed: "2026-12-03",
  publisher: "Example Project",
  kind: "roadmap",
  quote: "We aim to introduce post-quantum authentication in 2028.",
  target_date: "2028",
}

function document(statements: Statement[], statementHosts: string[] = []) {
  const capability = { status: "unknown", since_version: null, algorithm: null, note: "", sources: [] }
  return `---\n${JSON.stringify({
    schema_version: 1,
    id: "example",
    name: "Example Project",
    kind: "software",
    ecosystem: "tool",
    vendor: "Example Project",
    parent: null,
    uses_public_key_crypto: "yes",
    key_exchange: capability,
    signatures: capability,
    summary: "An example.",
    last_verified: "2026-12-03",
    confidence: "primary",
    docs_url: "https://docs.example.com/",
    statement_hosts: statementHosts,
    statements,
  })}\n---\n`
}

test("round-trips official statements separately from capability evidence", () => {
  const { entry, warnings } = parseEntry(document([roadmap]))
  expect(entry.statements).toEqual([roadmap])
  expect(entry.signatures.status).toBe("unknown")
  expect(warnings).toEqual([])
  expect(renderStatements([roadmap, { ...roadmap, published: null, target_date: undefined }])).toBe([
    "## Official statements",
    "",
    "- [Migration &#91;roadmap&#93;](<https://docs.example.com/roadmap>) · 2026-10-01 · Target 2028",
    "- [Migration &#91;roadmap&#93;](<https://docs.example.com/roadmap>) · read 2026-12-03",
  ].join("\n"))
})

test.each([
  [{ url: "https://docs.example.com.unrelated.test/roadmap" }, "official publisher host"],
  [{ url: "https://user:password@docs.example.com/roadmap" }, "without credentials"],
  [{ published: "2026-02-30" }, "published: must be YYYY-MM-DD"],
  [{ published: "2027-01-01" }, "on or before the access date"],
  [{ accessed: "2026-11-31" }, "accessed: must be YYYY-MM-DD"],
  [{ target_date: "2028-11-31" }, "target_date: must be YYYY"],
  [{ quote: " " }, "quote: required"],
] satisfies [Partial<Statement>, string][])("rejects invalid statements", (fields, error) => {
  expect(() => parseEntry(document([{ ...roadmap, ...fields }]))).toThrow(error)
})

test("checks statement chronology and repository ownership", () => {
  expect(() => parseEntry(document([
    { ...roadmap, published: null, url: "https://docs.example.com/undated" },
    roadmap,
  ]))).toThrow("order statements newest first")
  const official = { ...roadmap, url: "https://github.com/example/project/releases" }
  expect(parseEntry(document([official], ["github.com/example"])).entry.statements).toEqual([official])
  expect(() => parseEntry(document([official], ["github.com"]))).toThrow("with an owner")
  expect(() => parseEntry(document([official], ["github.com/another"]))).toThrow("official publisher host")
})
