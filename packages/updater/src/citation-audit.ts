#!/usr/bin/env -S bun --no-install
import { createHash } from "node:crypto"
import { createReadStream, lstatSync } from "node:fs"
import { parseArgs } from "node:util"
import { decodeHTML } from "entities/decode"
import { entryKey, loadMarkdownCatalog } from "../../../scripts/markdown"
import { calendarDate, httpsUrl, isRecord, nonEmpty, utcTimestamp, type Entry, type Source } from "../../../scripts/schema"
import { compareText } from "./core/types"

const help = `bun --no-install packages/updater/src/citation-audit.ts --catalog ROOT --snapshots FILE [--url HTTPS_URL]... [--fail-on-drift]

ROOT contains catalog/. Use - for a JSONL stream on stdin. Supply one snapshot
per URL with url, body (text, JSON or public HTML), optional content_type, status
(HTTP code or null for unreachable), and optional retrieved_at (UTC date or
timestamp). A status can be supplied without a body. Use truncated: true for
incomplete excerpts. These may report a text match but remain inconclusive.
Duplicate snapshots must agree. URL selection ignores fragments.
The limits are 4 MB per body, 8 MB per line and 512 MB per input stream.
No network requests or catalog writes.

Results go to stdout as JSONL. The summary goes to stderr. --fail-on-drift
returns 1 for absent quotes on checkable pages. Invalid input returns 2.
Matches locate text only. They provide no assessment of its meaning.`

const MAX_BODY = 4_000_000
const MAX_LINE = 8_000_000
const MAX_ARCHIVE = 512_000_000
const kinds = ["found", "quote-missing", "snapshot-missing", "source-unreachable", "could-not-check", "unquoted"] as const
type Kind = typeof kinds[number]
type Ref = [key: string, path: string]
type Citation = { url: string; quote: string | null; quote_sha256: string | null; refs: Ref[]; accessed?: string }
type Check = { url: string; http_status: number | null; retrieved_at: string | null; sha256: string | null }
type Result = { kind: Kind; match?: "exact" | "normalized" | "html-exact" | "html-normalized" | "json-exact" | "json-normalized"; reason?: string }
class InputError extends Error {}

function sha256(value: string) {
  return createHash("sha256").update(value).digest("hex")
}

function page(value: unknown, at: string) {
  if (typeof value !== "string" || value.length > 16_384 || /[\\\s\x00-\x1f]/.test(value) || !httpsUrl(value)) {
    throw new InputError(at + " requires an HTTPS URL without credentials (up to 16,384 characters)")
  }
  const url = new URL(value)
  url.hash = ""
  return url.href
}

function collect(entries: Entry[], targets: Set<string>) {
  const pages = new Map<string, Map<string, Citation>>()
  for (const entry of entries) {
    const key = entryKey(entry)
    function add(path: string, url: string, excerpt?: string, accessed?: string) {
      const address = page(url, "Catalog citation")
      if (targets.size && !targets.has(address)) return
      const quote = nonEmpty(excerpt) ? excerpt : null
      const digest = quote === null ? null : sha256(quote)
      const id = JSON.stringify([url, digest])
      const groups = pages.get(address) ?? new Map<string, Citation>()
      const group = groups.get(id) ?? { url, quote, quote_sha256: digest, refs: [] }
      group.refs.push([key, path])
      if (accessed && (!group.accessed || accessed > group.accessed)) group.accessed = accessed
      groups.set(id, group)
      pages.set(address, groups)
    }
    function sources(path: string, list: Source[] = []) {
      list.forEach((source, i) => add(path + "[" + i + "]", source.url, source.quote, source.accessed))
    }
    function assessment(fields: Pick<Entry, "key_exchange" | "signatures" | "scope_sources" | "statements">, prefix = "") {
      sources(prefix + "key_exchange.sources", fields.key_exchange.sources)
      sources(prefix + "signatures.sources", fields.signatures.sources)
      sources(prefix + "scope_sources", fields.scope_sources)
      sources(prefix + "statements", fields.statements)
    }
    assessment(entry)
    entry.versions?.forEach((version, i) => assessment(version, "versions[" + i + "]."))
    // Descriptions can be paraphrases. Never treat the description itself as a verbatim claim.
    if (entry.description_source) add("description_source", entry.description_source)
  }
  if (targets.size && targets.size !== pages.size) throw new InputError("A selected URL has no catalog citations")
  return pages
}

// Bound records before decoding them, including a final line without a newline.
async function* records(stream: AsyncIterable<Buffer>) {
  let total = 0
  let size = 0
  let line = 1
  // A producer can split even one line into millions of tiny chunks.
  let buffer = Buffer.alloc(64 * 1024)
  const decoder = new TextDecoder("utf-8", { fatal: true })
  function decode() {
    try {
      return decoder.decode(buffer.subarray(0, size))
    } catch {
      throw new InputError("Invalid UTF-8 at line " + line)
    }
  }
  for await (const chunk of stream) {
    total += chunk.length
    if (total > MAX_ARCHIVE) throw new InputError("Snapshot archive exceeds 512 MB")
    let start = 0
    while (start < chunk.length) {
      const end = chunk.indexOf(10, start)
      const piece = chunk.subarray(start, end < 0 ? chunk.length : end)
      const needed = size + piece.length
      if (needed > MAX_LINE) throw new InputError("Snapshot line exceeds 8 MB at line " + line)
      if (needed > buffer.length) {
        const grown = Buffer.alloc(Math.min(MAX_LINE, Math.max(needed, buffer.length * 2)))
        grown.set(buffer.subarray(0, size))
        buffer = grown
      }
      buffer.set(piece, size)
      size = needed
      if (end < 0) break
      yield { text: decode(), line }
      line++
      size = 0
      start = end + 1
    }
  }
  if (size) yield { text: decode(), line }
}

function retrievalDate(value: unknown): value is string {
  if (calendarDate(value)) return true
  if (typeof value !== "string") return false
  // Older archives include microseconds. Validate UTC components without rounding the original value.
  const match = /^(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d)(?:\.(\d{1,9}))?(?:Z|\+00:00)$/.exec(value)
  return !!match && utcTimestamp(match[1] + "." + (match[2] ?? "").padEnd(3, "0").slice(0, 3) + "Z")
}

function snapshot(text: string, line: number) {
  const at = "Snapshot line " + line
  let row: unknown
  try { row = JSON.parse(text) } catch { throw new InputError(at + " is invalid JSON") }
  if (!isRecord(row)) throw new InputError(at + " must be a record")
  const url = page(row.url, at)
  const { body, content_type, retrieved_at, truncated } = row
  if (body !== undefined && (typeof body !== "string" || Buffer.byteLength(body) > MAX_BODY)) {
    throw new InputError(at + " requires a text body of at most 4 MB")
  }
  if (content_type !== undefined && (typeof content_type !== "string" || !content_type.trim() || content_type.length > 512)) {
    throw new InputError(at + " has invalid content_type")
  }
  if (truncated !== undefined && typeof truncated !== "boolean") throw new InputError(at + " has invalid truncated flag")
  const status = row.status !== undefined ? row.status : row.http_status !== undefined ? row.http_status : 200
  if ((row.http_status !== undefined && status !== row.http_status) ||
    (status !== null && (typeof status !== "number" || !Number.isInteger(status) || status < 100 || status > 599)) ||
    (body === undefined && row.status === undefined && row.http_status === undefined)) {
    throw new InputError(at + " requires a body or HTTP status")
  }
  if (retrieved_at !== undefined && !retrievalDate(retrieved_at)) {
    throw new InputError(at + " has invalid retrieved_at")
  }
  return { url, body, type: content_type?.split(";")[0]?.trim().toLowerCase(), status, retrieved: retrieved_at,
    truncated: truncated === true }
}

const blocks = new Set("article aside blockquote br div h1 h2 h3 h4 h5 h6 hr li main p pre section table td th tr".split(" "))
const hidden = new Set(["head", "script", "style", "noscript", "template", "title"])

function visibleHtml(body: string, preserveMarkup = false) {
  const text = new HTMLRewriter().on("*", {
    element(element) {
      if (hidden.has(element.tagName) || element.hasAttribute("hidden") || element.getAttribute("aria-hidden") === "true") {
        element.remove()
        return
      }
      if (preserveMarkup) return
      if (blocks.has(element.tagName)) {
        element.before(" ")
        element.after(" ")
      }
      element.removeAndKeepContent()
    },
  }).onDocument({ comments(node) { node.remove() }, doctype(node) { node.remove() } }).transform(body)
  return preserveMarkup ? text : decodeHTML(text)
}

// Preserve case, numbers, punctuation and negations. No fuzzy or partial-token scoring.
function normalize(text: string) {
  return text.normalize("NFC").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim()
}

// Search one decoded value at a time. Joining fields could manufacture a quote.
// An embedded page in a registry description must not hide other JSON fields.
function jsonStrings(data: unknown) {
  const pending = [data]
  const values: string[] = []
  while (pending.length) {
    const item = pending.pop()
    if (typeof item === "string") {
      if (item && !hiddenMarkup.test(item)) values.push(item)
    } else if (isRecord(item) || Array.isArray(item)) {
      for (const value of Object.values(item)) pending.push(value)
    }
  }
  return values
}

const hiddenMarkup = /<!--|<(?:script|style|template|noscript|title)\b|<[^<>]*\s(?:hidden|aria-hidden)\b/i
const pageMarkup = /<!doctype html|<(?:html|head|body)\b/i

function literalSource(url: string, type: string | undefined, body: string) {
  // A raw code file may document HTML or include templates partway through a file.
  const { hostname, pathname } = new URL(url)
  return type === "text/plain" && hostname === "raw.githubusercontent.com" &&
    /\.(?:go|ya?ml|rs|toml|py|js|ts|c|cc|cpp|h|java|kt|rb|swift)$/i.test(pathname) &&
    !/^\s*</.test(body)
}

function inspect({ url, body, type, status, retrieved, truncated }: ReturnType<typeof snapshot>): (group: Citation) => Result {
  if (status === null || status < 200 || status >= 300) return () => ({ kind: "source-unreachable" })
  if (status !== 200 || !body?.trim()) return () => ({ kind: "could-not-check", reason: "incomplete" })
  if (/\.pdf$/i.test(new URL(url).pathname) || /^\s*%PDF-/.test(body) || body.includes("\0") ||
    (type && !["text/html", "application/xhtml+xml", "text/plain", "text/markdown", "application/json"].includes(type))) {
    return () => ({ kind: "could-not-check", reason: "unsupported-format" })
  }
  let values: string[] | undefined
  if (type === "application/json") {
    try { values = jsonStrings(JSON.parse(body)) } catch { return () => ({ kind: "could-not-check", reason: "invalid-json" }) }
  }
  const literal = literalSource(url, type, body)
  if (!literal && !values && /<title>\s*(?:just a moment|access denied|attention required|request blocked|sign in)\b|\bcf-browser-verification\b/i.test(body)) {
    return () => ({ kind: "could-not-check", reason: "interstitial" })
  }
  const html = !literal && !values && (type === "text/html" || type === "application/xhtml+xml" ||
    pageMarkup.test(body) ||
    (!type && /<!--|<(?:p|a|div|span|strong|b|i|em|code|h[1-6]|section|article|meta|img|li|table)\b/i.test(body)))
  let text = body
  if (!literal && (html || hiddenMarkup.test(body))) {
    // Do not feed an entire JSON document through an HTML parser.
    try { text = values ? "" : visibleHtml(body, !html) } catch { return () => ({ kind: "could-not-check", reason: "invalid-html" }) }
  }
  const normalized = normalize(text)
  return ({ quote, accessed }) => {
    if (!normalized && !values?.length) return { kind: "could-not-check", reason: "empty" }
    if (retrieved && accessed && retrieved.slice(0, 10) < accessed) return { kind: "could-not-check", reason: "older-than-citation" }
    if (quote === null) return { kind: "unquoted" }
    const needle = normalize(quote)
    const match = text.includes(quote) ? (html ? "html-exact" : "exact")
      : normalized.includes(needle) ? (html ? "html-normalized" : "normalized")
      : values?.some((value) => value.includes(quote)) ? "json-exact"
      : values?.some((value) => normalize(value).includes(needle)) ? "json-normalized" : undefined
    if (truncated) return { kind: "could-not-check", reason: "incomplete", match }
    return match ? { kind: "found", match } : { kind: "quote-missing" }
  }
}

export async function auditCitations(entries: Entry[], stream: AsyncIterable<Buffer>, urls: string[] = []) {
  const pages = collect(entries, new Set(urls.map((url) => page(url, "--url"))))
  const checked = new Map<string, { check: Check; type?: string; truncated: boolean; results: Map<Citation, Result> }>()
  for await (const { text, line } of records(stream)) {
    if (!text.trim()) continue
    const row = snapshot(text, line)
    const groups = pages.get(row.url)
    if (!groups) continue
    const check = { url: row.url, http_status: row.status, retrieved_at: row.retrieved ?? null,
      sha256: row.body === undefined ? null : sha256(row.body) }
    const prior = checked.get(row.url)
    if (prior) {
      if (prior.type !== row.type || prior.truncated !== row.truncated || JSON.stringify(prior.check) !== JSON.stringify(check)) {
        throw new InputError("Conflicting snapshots at line " + line)
      }
      continue
    }
    // Retain only hashes and results for selected citations, never entire pages.
    const match = inspect(row)
    const results = new Map<Citation, Result>()
    for (const group of groups.values()) results.set(group, match(group))
    checked.set(row.url, { check, type: row.type, truncated: row.truncated, results })
  }
  const counts = Object.fromEntries(kinds.map((kind) => [kind, 0]))
  let references = 0
  const rows = [...pages].flatMap(([address, groups]) => [...groups.values()].map((group) => {
    const record = checked.get(address)
    const result = record?.results.get(group) ?? { kind: "snapshot-missing" as const }
    counts[result.kind]++
    references += group.refs.length
    const refs = group.refs.sort(([a, x], [b, y]) => compareText(a, b) || compareText(x, y))
    return { url: group.url, quote_sha256: group.quote_sha256, refs, last_accessed: group.accessed ?? null,
      ...result, checks: record ? [record.check] : [] }
  })).sort((a, b) => compareText(a.url, b.url) || compareText(a.quote_sha256 ?? "", b.quote_sha256 ?? ""))
  return { rows, summary: { pages: pages.size, snapshots: checked.size, pairs: rows.length, references, counts } }
}

async function main() {
  const { values } = parseArgs({ args: process.argv.slice(2), options: {
    catalog: { type: "string" }, snapshots: { type: "string" }, url: { type: "string", multiple: true },
    "fail-on-drift": { type: "boolean" }, help: { type: "boolean" },
  } })
  if (values.help) {
    console.log(help)
    return 0
  }
  if (!values.catalog || !values.snapshots) throw new InputError(help)
  if (values.snapshots !== "-" && !lstatSync(values.snapshots).isFile()) throw new InputError("Expected a regular snapshots file")
  const { items, problems } = loadMarkdownCatalog(values.catalog, { allowPendingSetup: true })
  if (problems.length) throw new InputError("Catalog validation failed. Run bun run validate for details.")
  const stream = values.snapshots === "-" ? process.stdin : createReadStream(values.snapshots)
  const { rows, summary } = await auditCitations(items.map(({ entry }) => entry), stream, values.url)
  for (const row of rows) process.stdout.write(JSON.stringify(row) + "\n")
  console.error(JSON.stringify(summary))
  return values["fail-on-drift"] && summary.counts["quote-missing"] ? 1 : 0
}

if (import.meta.main) {
  try { process.exitCode = await main() } catch (error) {
    console.error(error instanceof InputError ? error.message : "Unable to audit citations. Check arguments and local files.")
    process.exitCode = 2
  }
}
