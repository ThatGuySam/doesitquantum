import { expect, test } from "bun:test"
import { createHash } from "node:crypto"
import { Readable } from "node:stream"
import { parseEntryFields } from "../../../scripts/entry-text"
import type { Entry } from "../../../scripts/schema"
import { auditCitations } from "../src/citation-audit"

const base = parseEntryFields(await Bun.file(new URL("./fixtures/catalog/npm/axios.md", import.meta.url)).text()).entry
const url = "https://example.org/document"
const quote = "It's enabled for clients."
const source = { url, quote, published: null, accessed: "2026-12-03", title: "Example" }
const axis = { ...base.key_exchange, sources: [source] }
const entry: Entry = { ...base, description_source: null, key_exchange: axis, signatures: axis }
const stream = (source: string) => Readable.from([Buffer.from(source)])
const lines = (rows: unknown[]) => stream(rows.map((row) => JSON.stringify(row)).join("\r\n"))
const digest = (text: string) => createHash("sha256").update(text).digest("hex")

test("one page supports distinct quote digests and all affected reference paths", async () => {
  const other = { ...source, quote: "No longer present." }
  const data: Entry = { ...entry, description_source: url, scope_sources: [other, source],
    statements: [{ ...source, publisher: "Example", kind: "announcement" }],
    versions: [{ version: "0.1", released: null, source: url, summary: "Example", key_exchange: axis,
      signatures: { ...axis, sources: [other] } }] }
  const body = "Private marker. " + quote
  const { rows, summary } = await auditCitations([data], lines([{ url, body }]))
  expect(summary).toMatchObject({ pages: 1, pairs: 3, references: 8,
    counts: { found: 1, unquoted: 1, "quote-missing": 1 } })
  expect(rows.find((row) => row.kind === "found")).toEqual({
    url, quote_sha256: digest(quote), kind: "found", match: "exact", last_accessed: source.accessed,
    refs: ["key_exchange.sources[0]", "scope_sources[1]", "signatures.sources[0]", "statements[0]",
      "versions[0].key_exchange.sources[0]"].map((path) => ["npm/axios", path]),
    checks: [{ url, http_status: 200, retrieved_at: null, sha256: digest(body) }],
  })
  expect(rows.find((row) => row.kind === "unquoted")).toMatchObject({ quote_sha256: null, refs: [["npm/axios", "description_source"]] })
  expect(JSON.stringify(rows)).not.toContain(quote)
  expect(JSON.stringify(rows)).not.toContain("Private marker")
})

test("exact, normalized and visible HTML matches preserve punctuation and case", async () => {
  const examples = [
    [quote, "exact"],
    ["It’s  enabled\n   for clients.", "normalized"],
    ["<p>It&apos;s <b>enabled</b> for clients.</p>", "html-exact"],
    ["<p>It&rsquo;s <b>enabled</b>\nfor&nbsp;clients.</p>", "html-normalized"],
  ]
  for (const [body, match] of examples) {
    const data = Buffer.from(JSON.stringify({ url, body }))
    const bytes = Readable.from(Array.from(data, (byte) => Buffer.from([byte])))
    expect((await auditCitations([entry], bytes)).rows[0]).toMatchObject({ kind: "found", match })
  }
  for (const body of [
    "It's not enabled for clients.", "It's enabled for Clients.", "It's enabled for clients!",
    "<head><title>" + quote + "</title></head><p>New text</p>",
    '<div title="' + quote + '">New text</div><!--' + quote + '-->',
    "<script>" + quote + "</script><style>" + quote + "</style><p>New text</p>",
    "<span hidden>" + quote + "</span><p>New text</p>",
  ]) {
    expect((await auditCitations([entry], lines([{ url, body }]))).rows[0]?.kind).toBe("quote-missing")
  }
})

test("registry JSON isolates escaped fields, markup and literal evidence", async () => {
  async function check(body: string) {
    const line = { url, body, content_type: "application/json; charset=utf-8" }
    return (await auditCitations([entry], lines([line]))).rows[0]
  }
  expect(await check(JSON.stringify({ info: { description: "<script>hidden</script>", summary: quote } })))
    .toMatchObject({ kind: "found", match: "json-exact" })
  expect(await check(JSON.stringify({ info: [{ summary: "It’s enabled\nfor clients." }] })))
    .toMatchObject({ kind: "found", match: "json-normalized" })
  expect(await check('{"x":"It\\u0027s enabled for clients."}')).toMatchObject({ kind: "found", match: "json-exact" })
  expect(await check(JSON.stringify({ first: "It's enabled", second: "for clients." }))).toMatchObject({ kind: "quote-missing" })
  expect(await check(JSON.stringify({ other: "replace", script: "<script>" + quote + "</script>" })))
    .toMatchObject({ kind: "quote-missing" })
  expect(await check("{")).toMatchObject({ kind: "could-not-check", reason: "invalid-json" })
  const version = { ...source, quote: '"Version":"v1.2.3"' }
  const raw = { url, body: '{"Version":"v1.2.3"}', content_type: "application/json" }
  const rows = (await auditCitations([{ ...entry, scope_sources: [version] }], lines([raw]))).rows
  expect(rows.find((row) => row.quote_sha256 === digest(version.quote))).toMatchObject({ kind: "found", match: "exact" })
})

test("raw source templates and comments do not turn a code file into an HTML page", async () => {
  for (const [file, body] of [
    ["config.go", "package example\nconst page = `<!DOCTYPE html><html><head></head></html>`\n" + quote],
    ["config.yaml", "# <html> and <script> are examples\nlabel: " + quote],
  ] as const) {
    const url = "https://raw.githubusercontent.com/example/repo/v1/" + file
    const raw = { ...source, url }
    const data = { ...entry, key_exchange: { ...axis, sources: [raw] }, signatures: { ...axis, sources: [] } }
    const check = async (body: string) =>
      (await auditCitations([data], lines([{ url, body, content_type: "text/plain" }]))).rows[0]
    expect(await check(body)).toMatchObject({ kind: "found", match: "exact" })
    expect((await check("<script>" + quote + "</script>"))?.kind).toBe("could-not-check")
  }
})

test("incomplete or unavailable pages never confirm or disprove a quote", async () => {
  expect((await auditCitations([entry], lines([]))).rows[0]).toMatchObject({ kind: "snapshot-missing", checks: [] })
  for (const status of [403, 404, 429, 503, null]) {
    expect((await auditCitations([entry], lines([{ url, status, body: quote }]))).rows[0]?.kind).toBe("source-unreachable")
  }
  for (const row of [
    { status: 200 }, { body: "" }, { body: "<script>Only scripts</script>" }, { body: quote, truncated: true },
    { http_status: 206, body: quote }, { body: "%PDF-1.4" }, { body: quote, content_type: "application/pdf" },
    { body: "<title>Just a moment...</title>" + quote }, { body: "x\u0000" + quote },
  ]) {
    expect((await auditCitations([entry], lines([{ url, ...row }]))).rows[0]?.kind).toBe("could-not-check")
  }
})

test("truncated excerpts report a text match without passing or failing a full citation check", async () => {
  const data = { ...entry, scope_sources: [{ ...source, quote: "Absent here." }] }
  const snapshot = { url, body: "<p>It&rsquo;s enabled for clients.</p>", truncated: true }
  const { rows, summary } = await auditCitations([data], lines([snapshot]))
  expect(summary.counts).toMatchObject({ found: 0, "quote-missing": 0, "could-not-check": 2 })
  expect(rows.find((row) => row.quote_sha256 === digest(quote))).toMatchObject({
    kind: "could-not-check", reason: "incomplete", match: "html-normalized",
  })
  expect(rows.filter((row) => row.match)).toHaveLength(1)
})

test("scripts cannot satisfy a citation through a misleading content type", async () => {
  const snapshot = { url, body: "<script>" + quote + "</script>", content_type: "text/plain" }
  expect((await auditCitations([entry], lines([snapshot]))).rows[0]?.kind).toBe("could-not-check")
})

test("multi-chunk lines retain bytes and reset the buffer across records", async () => {
  const text = JSON.stringify({ url, body: "a".repeat(140_000) + quote })
  const tail = "\r\n" + JSON.stringify({ url: url + "/second", status: 404 })
  const bytes = Readable.from([text.slice(0, 60_000), text.slice(60_000, 125_000), text.slice(125_000) + tail].map((s) => Buffer.from(s)))
  const { rows } = await auditCitations([{ ...entry, description_source: url + "/second" }], bytes)
  expect(rows.map((row) => row.kind)).toEqual(["found", "source-unreachable"])
})

test("UTC retrieval dates are preserved and must cover the latest reference in a group", async () => {
  for (const retrieved_at of ["2026-12-03", "2026-12-03T10:01:01Z", "2026-12-03T10:01:01.123456+00:00"]) {
    const report = await auditCitations([entry], lines([{ url, body: quote, retrieved_at }]))
    expect(report.rows[0]?.checks[0]?.retrieved_at).toBe(retrieved_at)
    expect(report.rows[0]?.kind).toBe("found")
  }
  const changed = { ...entry, scope_sources: [{ ...source, accessed: "2026-12-04" }] }
  const snapshot = { url, body: quote, retrieved_at: "2026-12-03" }
  expect((await auditCitations([changed], lines([snapshot]))).rows[0]).toMatchObject({
    kind: "could-not-check", reason: "older-than-citation", last_accessed: "2026-12-04",
  })
  for (const retrieved_at of ["2026-02-29", "2026-02-29T10:01:01Z", "2026-12-03T25:00:00Z", "2026-12-03T01:00:00"]) {
    await expect(auditCitations([entry], lines([{ ...snapshot, retrieved_at }]))).rejects.toThrow("retrieved_at")
  }
})

test("URL filters reuse page fragments and duplicate snapshots, with deterministic ordering", async () => {
  const first = { ...entry, description_source: "https://example.org/other" }
  const second = { ...entry, id: "a", scope_sources: [{ ...source, url: url + "#heading" }] }
  const row = { url, body: quote }
  const extra = { url: first.description_source, status: 500 }
  const result = await auditCitations([first, second], lines([row, extra, row]), [url])
  expect(result.summary).toMatchObject({ pages: 1, snapshots: 1, pairs: 2, references: 5, counts: { found: 2 } })
  expect(result.rows.map((r) => r.url)).toEqual([url, url + "#heading"])
  expect(await auditCitations([second, first], lines([extra, row]), [url + "#heading", url])).toEqual(result)
  await expect(auditCitations([entry], lines([row, { url, status: 404 }]))).rejects.toThrow("Conflicting snapshots")
  await expect(auditCitations([entry], lines([]), [url + "/unknown"])).rejects.toThrow("no catalog citations")
})

test("malformed and oversized input fails closed without including snapshot contents", async () => {
  for (const invalid of [{ url }, { url, body: 4 }, { url, status: 404, http_status: 200 }, { url, status: "ok" },
    { url, body: quote, content_type: "a".repeat(513) }, { url, body: quote, truncated: "false" },
    { url: url + "a".repeat(16_384), body: quote }, { url: "https://example.org\\page", body: quote },
    { url: "file:///tmp/test", body: quote }, { url: "https://user:pass@example.org/", body: quote }]) {
    await expect(auditCitations([entry], lines([invalid]))).rejects.toThrow("line 1")
  }
  await expect(auditCitations([entry], stream("\ninvalid private input"))).rejects.toThrow(/^Snapshot line 2 is invalid JSON$/)
  await expect(auditCitations([entry], Readable.from([Buffer.from([255])]))).rejects.toThrow("Invalid UTF-8")
  await expect(auditCitations([entry], lines([{ url, body: "x".repeat(4_000_001) }]))).rejects.toThrow("4 MB")
  await expect(auditCitations([entry], stream("x".repeat(8_000_001)))).rejects.toThrow("8 MB")
})

test("CLI uses local stdin with opt-in drift exit and no partial report on malformed input", () => {
  const path = new URL("../src/citation-audit.ts", import.meta.url).pathname
  const root = new URL("./fixtures", import.meta.url).pathname
  const target = base.key_exchange.sources[0]!.url
  const run = (text: string, ...args: string[]) => Bun.spawnSync({
    cmd: [process.execPath, "--no-install", path, "--catalog", root, "--snapshots", "-", "--url", target, ...args],
    stdin: Buffer.from(text), stdout: "pipe", stderr: "pipe",
  })
  const changed = JSON.stringify({ url: target, body: "New text." })
  expect(run("", "--help").stdout.toString()).toContain("--fail-on-drift")
  const partial = run(JSON.stringify({ url: target, body: "Partial.", truncated: true }), "--fail-on-drift")
  expect(partial.exitCode).toBe(0)
  expect(JSON.parse(partial.stdout.toString()).kind).toBe("could-not-check")
  expect(run(changed).exitCode).toBe(0)
  const drift = run(changed, "--fail-on-drift")
  expect(drift.exitCode).toBe(1)
  expect(JSON.parse(drift.stdout.toString()).kind).toBe("quote-missing")
  expect(JSON.parse(drift.stderr.toString()).pairs).toBe(1)
  expect(run(JSON.stringify({ url: target, status: 403 }), "--fail-on-drift").exitCode).toBe(0)
  const failed = run(changed + "\ninvalid private input")
  expect(failed.exitCode).toBe(2)
  expect(failed.stdout.length).toBe(0)
  expect(failed.stderr.toString()).not.toContain("private input")
})

test("literal markup survives typed source snapshots", async () => {
  for (const [content_type, excerpt] of [
    ["text/plain", "let key = SigningKey::<Shake128f>::new(&mut rng);"],
    ["text/plain", "B<Certificate> is a setting."],
    ["text/markdown", "**Experimental**<br/>This is a preview."],
    ["application/json", "Use <code>Policy</code> here."],
  ] as const) {
    const key_exchange = { ...axis, sources: [{ ...source, quote: excerpt }] }
    const data = { ...entry, key_exchange, signatures: key_exchange }
    const body = content_type === "application/json" ? JSON.stringify({ help: excerpt }) : "<p>Usage</p>\n" + excerpt
    const report = await auditCitations([data], lines([{ url, body, content_type }]))
    expect(report.rows[0]).toMatchObject({ kind: "found", match: "exact" })
  }
})

test("malformed publisher JSON cannot establish drift", async () => {
  const page = { url, body: '{"truncated":', content_type: "application/json; charset=utf-8" }
  expect((await auditCitations([entry], lines([page]))).rows[0])
    .toMatchObject({ kind: "could-not-check", reason: "invalid-json" })
})

test("a specification source can include style blocks alongside quoted markup", async () => {
  const excerpt = "<dfn>pubKeyCredParams</dfn> :: accepted types"
  const body = "<style>/* " + quote + " */</style>\n" + excerpt
  const key_exchange = { ...axis, sources: [{ ...source, quote: excerpt }] }
  const { rows } = await auditCitations([{ ...entry, key_exchange }], lines([{ url, body, content_type: "text/plain" }]))
  expect(rows.find((row) => row.quote_sha256 === digest(excerpt))?.kind).toBe("found")
  expect(rows.find((row) => row.quote_sha256 === digest(quote))?.kind).toBe("quote-missing")
})
