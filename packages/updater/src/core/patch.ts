import { parseDocument } from "yaml"
import { entryFile, entryKey, parseEntryFields } from "../../../../scripts/entry-text"
import { catalogKey } from "../../../../scripts/product"
import { calendarDate, entryProblems, httpsUrl, isEntry, isRecord, isStatus, nonEmpty, type Entry } from "../../../../scripts/schema"
import { renderNewEntry } from "./template"
import { type Change, type ChangelogNote, type Evidence, type SetChange } from "./types"

const AUTOMATED_FIELDS = new Set([
  "latest_known_version", "latest_known_version_source", "latest_known_version_checked",
  "dependencies", "description", "description_source",
])

export function isAgent(method: string): boolean {
  return /^agent:\s*\S/.test(method)
}

function isEvidence(value: unknown): value is Evidence {
  return isRecord(value) && typeof value.url === "string" && httpsUrl(value.url) &&
    typeof value.retrieved_at === "string" && calendarDate(value.retrieved_at.slice(0, 10)) &&
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(value.retrieved_at) &&
    Number.isFinite(Date.parse(value.retrieved_at)) &&
    (value.sha256 === undefined || (typeof value.sha256 === "string" && /^[a-f0-9]{64}$/.test(value.sha256)))
}

function readNote(value: unknown): ChangelogNote | null {
  if (value === null || value === undefined) return null
  if (isRecord(value) && nonEmpty(value.summary)) {
    if (value.type === "added" || value.type === "corrected") return { type: value.type, summary: value.summary }
    if (value.type === "status" && (value.capability === "key_exchange" || value.capability === "signatures") &&
      isStatus(value.from) && isStatus(value.to) && value.from !== value.to) {
      return { type: value.type, summary: value.summary, capability: value.capability, from: value.from, to: value.to }
    }
  }
  throw new Error("Invalid changelog note")
}

export function readChange(line: string): Change {
  const value: unknown = JSON.parse(line)
  if (!isRecord(value) || !catalogKey(value.key) || !nonEmpty(value.path) || !nonEmpty(value.method) ||
    !Array.isArray(value.evidence) || !value.evidence.length || !value.evidence.every(isEvidence)) {
    throw new Error("Expected a catalog key, path, method, and HTTPS evidence with retrieval time")
  }
  const { key, path, method, evidence } = value
  if (method.startsWith("agent:") && !isAgent(method)) throw new Error("Agent methods need a description")
  const base = { key, path, method, evidence }
  const changelog = readNote(value.changelog)
  if (value.op === "set" && isRecord(value.fields) && Object.keys(value.fields).length &&
    (value.expect == null || isRecord(value.expect)) && changelog?.type !== "added") {
    return { ...base, op: "set", expect: value.expect, fields: value.fields, changelog }
  }
  if (value.op === "add-entry" && changelog?.type === "added" &&
    (value.body == null || typeof value.body === "string")) {
    if (!isRecord(value.entry) || value.entry.schema_version !== 3) throw new Error("Expected schema_version 3 for a new entry")
    if (!isEntry(value.entry)) throw new Error(entryProblems(value.entry).join("\n"))
    return { ...base, op: "add-entry", entry: value.entry, body: value.body, changelog: { ...changelog, type: "added" } }
  }
  if (value.op === "write-file" && changelog === null && typeof value.content === "string") {
    return { ...base, op: "write-file", content: value.content }
  }
  throw new Error(`Invalid ${String(value.op)} change`)
}

function canonical(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonical)
  if (isRecord(value)) return Object.fromEntries(Object.keys(value).sort().map((key) => [key, canonical(value[key])]))
  return value
}

export function sameValue(a: unknown, b: unknown): boolean {
  return JSON.stringify(canonical(a)) === JSON.stringify(canonical(b))
}

type PatchResult =
  | { state: "unchanged" | "stale" | "exists" }
  | { state: "changed"; text: string; entry?: Entry }

function validateEntry(text: string, change: Change): Entry {
  if (new TextEncoder().encode(text).byteLength > 256 * 1024) throw new Error("Entry exceeds 256 KiB")
  const { entry } = parseEntryFields(text)
  if (entry.schema_version !== 3 || entryKey(entry) !== change.key || entryFile(entry) !== change.path) {
    throw new Error("Change key and path must match a schema_version 3 entry")
  }
  return entry
}

function patchEntry(text: string, change: SetChange): PatchResult {
  const before = validateEntry(text, change)
  for (const key of Object.keys(change.fields)) {
    if (["__proto__", "prototype", "constructor", "<<"].includes(key) ||
      (!isAgent(change.method) && !AUTOMATED_FIELDS.has(key))) throw new Error(`Field is not editable by ${change.method}: ${key}`)
  }
  const front = /^---(?:\r\n|\n)([\s\S]*?)^---[ \t]*(?:\r\n|\n)/m.exec(text)
  if (!front || front.index !== 0 || front[1] === undefined) throw new Error("Expected YAML front matter")
  const document = parseDocument(front[1], { schema: "core", uniqueKeys: true })
  const current: unknown = document.toJS({ maxAliasCount: 0 })
  if (!isRecord(current)) throw new Error("Expected YAML mapping")
  const fields = Object.entries(change.fields).filter(([key, value]) => !sameValue(current[key], value))
  if (!fields.length) return { state: "unchanged" }
  if (Object.entries(change.expect ?? {}).some(([key, value]) =>
    !sameValue(key === "dependencies" ? current[key] ?? null : current[key], value))) return { state: "stale" }
  for (const [key, value] of fields) document.setIn([key], value)
  const newline = text.startsWith("---\r\n") ? "\r\n" : "\n"
  const yaml = document.toString({ lineWidth: 0 }).replaceAll("\n", newline)
  const next = `---${newline}${yaml}${front[0].slice(3 + newline.length + front[1].length)}${text.slice(front[0].length)}`
  const entry = validateEntry(next, change)
  const note = change.changelog
  for (const capability of ["key_exchange", "signatures"] as const) {
    const from = before[capability].status
    const to = entry[capability].status
    if (from !== to && (note?.type !== "status" || note.capability !== capability || note.from !== from || note.to !== to)) {
      throw new Error(`A ${capability} status change needs a matching changelog note`)
    }
  }
  if (note?.type === "status" && (!isAgent(change.method) || before[note.capability].status !== note.from ||
    entry[note.capability].status !== note.to)) throw new Error("Status changelog note must match an agent edit")
  return { state: "changed", text: next, entry }
}

export function applyChange(text: string | undefined, change: Change): PatchResult {
  if (change.op === "write-file") {
    if (!/^lists\/(?:[a-z0-9][a-z0-9-]*\/)+\d{4}-\d{2}-\d{2}\.json$/.test(change.path)) {
      throw new Error("Snapshot path must be a dated JSON file under lists/")
    }
    JSON.parse(change.content)
    return text === change.content ? { state: "unchanged" } : { state: "changed", text: change.content }
  }
  if (change.op === "add-entry") {
    if (text !== undefined) return { state: "exists" }
    const rendered = renderNewEntry(change.entry, change.body)
    return { state: "changed", text: rendered, entry: validateEntry(rendered, change) }
  }
  if (text === undefined) throw new Error("Entry does not exist")
  return patchEntry(text, change)
}
