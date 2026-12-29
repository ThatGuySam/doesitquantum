import { digestEnd, digestPath } from "./digest"
import { parseSignals } from "./signal-registry"
import { isMap, isScalar, parseDocument } from "yaml"
import { entryFile, entryKey, generatedEntrySections, parseEntryFields, renderListCredits, renderStatements, stringifyFrontMatter } from "../../../../scripts/entry-text"
import { DEPENDENCY_INFERENCE_METHOD, isFlagDetails, isFlagId } from "../../../../scripts/flags"
import { catalogKey } from "../../../../scripts/product"
import { calendarDate, entryProblems, greenEvidenceProblems, httpsUrl, isEntry, isRecord, isStatus, nonEmpty, sameValue, type Entry } from "../../../../scripts/schema"
import { isObservation, newObservations, observationPath, readObservations } from "./observations"
import { renderNewEntry } from "./template"
import { SERIES_METHOD, SERIES_TRANSITIONS, endpointScoped, logUrl } from "./tls-promotion"
import { parseTlsState, TLS_STATE_PATH } from "./tls-state"
import { REVOKE_RULES, type Change, type ChangelogNote, type Evidence, type RevokeRule, type SetChange } from "./types"

const AUTOMATED_FIELDS = new Set([
  "latest_known_version", "latest_known_version_source", "latest_known_version_checked",
  "dependencies", "description", "description_source",
])

const SERIES_FIELDS = new Set(["key_exchange", "status_changed"])

// Only a completed, authenticated observation series may make these key-exchange changes without an agent.
function seriesTransition(method: string, note: ChangelogNote & { type: "status" }) {
  return method === SERIES_METHOD && note.capability === "key_exchange" &&
    SERIES_TRANSITIONS.some(([from, to]) => from === note.from && to === note.to)
}

/**
 * An observation series may change only the endpoint entry's key-exchange status, with a matching note,
 * the observation log as its single evidence URL, and at most one appended source.
 */
function checkSeriesEdit(before: Entry, after: Entry, change: SetChange) {
  const note = change.changelog
  const host = before.check?.[0]?.host.toLowerCase()
  const fail = (reason: string) => new Error(`Observation series edit refused: ${reason}`)
  if (change.body !== undefined) throw fail("no body edits")
  if (note?.type !== "status" || !seriesTransition(change.method, note) || note.from === note.to) throw fail("needs an allowed status note")
  if (!host || !endpointScoped(before, host)) throw fail("entry is not scoped to one endpoint")
  const url = logUrl(host)
  if (change.evidence.length !== 1 || change.evidence[0]!.url !== url) throw fail("evidence must be the observation log")
  const [old, next] = [before.key_exchange, after.key_exchange]
  if (old.status !== note.from || next.status !== note.to) throw fail("status does not match the note")
  const { status: _a, algorithm: oldAlgorithm, note: _b, sources: oldSources, ...oldRest } = old
  const { status: _c, algorithm: newAlgorithm, note: _d, sources: newSources, ...newRest } = next
  if (!sameValue(oldRest, newRest)) throw fail("only status, algorithm, note and one source may change")
  if (newAlgorithm !== oldAlgorithm && next.status !== "pq-default") throw fail("algorithm changes only with pq-default")
  const appended = newSources.length - oldSources.length
  if (appended < 0 || appended > 1 || !sameValue(newSources.slice(0, oldSources.length), oldSources) ||
    (appended === 1 && newSources.at(-1)!.url !== url)) throw fail("sources may only gain the observation log")
  if (!sameValue(before.signatures, after.signatures)) throw fail("signatures are never changed")
}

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
  if (value.op === "remove-entry") {
    if (!isAgent(method) || !isRecord(value.expect) || value.expect.key !== key ||
      !nonEmpty(value.reason) || /[\r\n]/.test(value.reason) || changelog !== null) {
      throw new Error("Removal requires an agent method, a matching expect.key, and a one-line reason")
    }
    return { ...base, op: "remove-entry", expect: { key }, reason: value.reason }
  }
  if (value.op === "set" && isRecord(value.fields) && (Object.keys(value.fields).length || typeof value.body === "string") &&
    (value.body === undefined || typeof value.body === "string") &&
    (value.expect == null || isRecord(value.expect)) && changelog?.type !== "added") {
    return { ...base, op: "set", expect: value.expect, fields: value.fields, body: value.body, changelog }
  }
  if (value.op === "add-entry" && changelog?.type === "added" &&
    (value.body == null || typeof value.body === "string")) {
    if (!isRecord(value.entry) || value.entry.schema_version !== 3) throw new Error("Expected schema_version 3 for a new entry")
    if (!isEntry(value.entry)) throw new Error(entryProblems(value.entry).join("\n"))
    return { ...base, op: "add-entry", entry: value.entry, body: value.body, changelog: { ...changelog, type: "added" } }
  }
  if (value.op === "append-observations" && method === "observe:tls" && changelog === null &&
    Array.isArray(value.observations) && value.observations.length > 0 && value.observations.every(isObservation)) {
    return { ...base, op: "append-observations", observations: value.observations }
  }
  if (value.op === "write-file" && changelog === null && typeof value.content === "string") {
    return { ...base, op: "write-file", content: value.content }
  }
  const { capability, flag, state, id, reason, rule } = value
  if (changelog === null && (capability === "key_exchange" || capability === "signatures")) {
    if (value.op === "flag") {
      if ((state === undefined || state === "open") && isFlagDetails(flag)) {
        return { ...base, op: "flag", capability, flag }
      }
      if ((state === "resolved" || state === "dismissed") && isFlagId(id) &&
        (isAgent(method) || (state === "resolved" && method === DEPENDENCY_INFERENCE_METHOD)) &&
        nonEmpty(reason) && !/[\r\n]/.test(reason)) {
        return { ...base, op: "flag", capability, state, id, reason }
      }
    }
    if (value.op === "revoke" && isFlagDetails(flag) && (REVOKE_RULES as readonly unknown[]).includes(rule)) {
      return { ...base, op: "revoke", capability, rule: rule as RevokeRule, flag }
    }
  }
  throw new Error(`Invalid ${String(value.op)} change`)
}

export { sameValue } from "../../../../scripts/schema"

type PatchResult =
  | { state: "unchanged" | "stale" | "exists" }
  | { state: "removed"; entry: Entry }
  | { state: "changed"; text: string; entry?: Entry }

function validateEntry(text: string, change: Change, { allowPendingSetup = false } = {}): Entry {
  if (new TextEncoder().encode(text).byteLength > 256 * 1024) throw new Error("Entry exceeds 256 KiB")
  const { entry } = parseEntryFields(text, { allowPendingSetup })
  if (entry.schema_version !== 3 || entryKey(entry) !== change.key || entryFile(entry) !== change.path) {
    throw new Error("Change key and path must match a schema_version 3 entry")
  }
  return entry
}

function patchYaml(yaml: string, document: ReturnType<typeof parseDocument>, fields: [string, unknown][], newline: string): string {
  const options = { lineWidth: 0, aliasDuplicateObjects: false }
  const mapping = document.contents
  if (!isMap(mapping) || mapping.flow) {
    for (const [key, value] of fields) document.setIn([key], value)
    return document.toString(options).replaceAll("\n", newline)
  }
  const edits = fields.map(([key, value]) => {
    const pair = mapping.items.find(({ key: node }) => isScalar(node) && node.value === key)
    const start = isScalar(pair?.key) ? pair.key.range?.[0] : undefined
    const end = pair?.value && typeof pair.value === "object" && "range" in pair.value && Array.isArray(pair.value.range)
      ? Number(pair.value.range[1]) : undefined
    const rendered = stringifyFrontMatter({ [key]: value }).replaceAll("\n", newline)
    if (start === undefined || end === undefined) return { start: yaml.length, end: yaml.length, rendered }
    const lineEnd = yaml[end - 1] === "\n" ? end : yaml.indexOf("\n", end) + 1 || yaml.length
    return { start, end: lineEnd, rendered }
  })
  for (const { start, end, rendered } of edits.reverse().sort((a, b) => b.start - a.start)) {
    yaml = yaml.slice(0, start) + rendered + yaml.slice(end)
  }
  return yaml
}

// Reviews may supply a rendered body instead of just prose. Strip only exact
// generated footers. A different heading's content needs explicit review.
function entryProse(body: string, entry: Entry, before = entry): string {
  let prose = body.replaceAll("\r\n", "\n").trimEnd()
  const footers = [...new Set([entry, before])].flatMap(({ statements, list_credits }) => [
    ...(statements?.length ? [renderStatements(statements)] : []),
    ...(list_credits ? [renderListCredits(list_credits)] : []),
  ])
  for (;;) {
    const match = footers.find((footer) => prose.endsWith(`\n${footer}`) || prose === footer)
    if (!match) break
    prose = prose.slice(0, -match.length).trimEnd()
  }
  if ((before.statements?.length || entry.statements?.length) && /^ {0,3}##[ \t]+Official statements[ \t]*$/m.test(prose)) {
    throw new Error("Review conflicting Official statements before updating the body")
  }
  if ((before.list_credits || entry.list_credits) && /^ {0,3}##[ \t]+List credits[ \t]*$/m.test(prose)) {
    throw new Error("Review conflicting List credits before updating the body")
  }
  return prose
}

function patchEntry(text: string, change: SetChange, allowPendingSetup: boolean,
  additionalStatusNote?: ChangelogNote, validatedInference = false): PatchResult {
  const before = validateEntry(text, change, { allowPendingSetup })
  if (change.body !== undefined && !isAgent(change.method)) throw new Error("Markdown body edits require an agent method")
  for (const key of Object.keys(change.fields)) {
    if (["__proto__", "prototype", "constructor", "<<"].includes(key) ||
      (!isAgent(change.method) && !AUTOMATED_FIELDS.has(key) &&
        !(change.method === SERIES_METHOD && SERIES_FIELDS.has(key)) &&
        !(validatedInference && (SERIES_FIELDS.has(key) || key === "signatures")))) {
      throw new Error(`Field is not editable by ${change.method}: ${key}`)
    }
  }
  const front = /^---(?:\r\n|\n)([\s\S]*?)^---[ \t]*(?:\r\n|\n)/m.exec(text)
  if (!front || front.index !== 0 || front[1] === undefined) throw new Error("Expected YAML front matter")
  const document = parseDocument(front[1], { schema: "core", uniqueKeys: true })
  const current: unknown = document.toJS({ maxAliasCount: 0 })
  if (!isRecord(current)) throw new Error("Expected YAML mapping")
  const fields = Object.entries(change.fields).filter(([key, value]) => !sameValue(current[key], value))
  const newline = text.startsWith("---\r\n") ? "\r\n" : "\n"
  const yaml = fields.length ? patchYaml(front[1], document, fields, newline) : front[1]
  const prefix = front[0].replace(front[1], () => yaml)
  const previousBody = text.slice(front[0].length)
  let next = prefix + previousBody
  const entry = validateEntry(next, change)
  if (!validatedInference && [entry.key_exchange, entry.signatures].some((capability, index) =>
    capability.inference && !sameValue(capability.inference, [before.key_exchange, before.signatures][index]?.inference))) {
    throw new Error("Dependency inference provenance requires a validated batch")
  }
  const green = greenEvidenceProblems(entry)
  if (green.length) throw new Error(green.join("\n"))
  const oldSections = generatedEntrySections(before)
  const newSections = generatedEntrySections(entry)
  if (change.body !== undefined || oldSections !== newSections) {
    const prose = entryProse(change.body ?? previousBody, entry, before)
    const rendered = `\n${prose.trimStart()}${newSections}\n`
    next = prefix + rendered.replaceAll("\n", newline)
  }
  if (next === text) return { state: "unchanged" }
  if (Object.entries(change.expect ?? {}).some(([key, value]) =>
    !sameValue(Object.hasOwn(current, key) ? current[key] : null, value))) return { state: "stale" }
  if (new TextEncoder().encode(next).byteLength > 256 * 1024) throw new Error("Entry exceeds 256 KiB")
  const note = change.changelog
  for (const capability of ["key_exchange", "signatures"] as const) {
    const from = before[capability].status
    const to = entry[capability].status
    if (from !== to && ![note, additionalStatusNote].some((status) =>
      status?.type === "status" && status.capability === capability && status.from === from && status.to === to)) {
      throw new Error(`A ${capability} status change needs a matching changelog note`)
    }
  }
  if (change.method === SERIES_METHOD) checkSeriesEdit(before, entry, change)
  if (note?.type === "status" && (!(isAgent(change.method) || seriesTransition(change.method, note) || validatedInference) ||
    before[note.capability].status !== note.from ||
    entry[note.capability].status !== note.to)) throw new Error("Status changelog note must match an agent edit")
  return { state: "changed", text: next, entry }
}

export function applyChange(text: string | undefined, change: Change,
  { allowPendingSetup = false, additionalStatusNote, validatedInference = false }:
    { allowPendingSetup?: boolean; additionalStatusNote?: ChangelogNote; validatedInference?: boolean } = {}): PatchResult {
  if (change.method === DEPENDENCY_INFERENCE_METHOD && !validatedInference) {
    throw new Error("Dependency inference requires a validated batch")
  }
  if (change.op === "flag" || change.op === "revoke") throw new Error("Flag and revoke operations require the catalog batch planner")
  if (change.op === "remove-entry") {
    if (!isAgent(change.method) || change.expect.key !== change.key || !nonEmpty(change.reason) || /[\r\n]/.test(change.reason)) {
      throw new Error("Removal requires an agent method, a matching expect.key, and a one-line reason")
    }
    if (!change.path.startsWith("catalog/") || !change.path.endsWith(".md")) throw new Error("Removal requires a catalog entry path")
    if (text === undefined) return { state: "unchanged" }
    const { entry } = parseEntryFields(text)
    if (entryKey(entry) !== change.expect.key || entryFile(entry) !== change.path) return { state: "stale" }
    return { state: "removed", entry }
  }
  if (change.op === "append-observations") {
    const host = change.observations[0]?.host
    if (!host || change.method !== "observe:tls" || change.path !== observationPath(host) ||
      change.key !== `tls/${host}` || !change.observations.every((row) => isObservation(row) && row.host === host)) {
      throw new Error("TLS observations must append to their own host log")
    }
    const previous = text ?? ""
    const added = newObservations(readObservations(previous, host), change.observations)
    if (!added.length) return { state: "unchanged" }
    const separator = previous && !previous.endsWith("\n") ? "\n" : ""
    return { state: "changed", text: previous + separator + added.map((row) => JSON.stringify(row) + "\n").join("") }
  }
  if (change.op === "write-file") {
    if (digestPath(change.path) && change.key === "digest/daily" && change.method === "digest:daily") {
      const end = digestEnd(change.content)
      const latest = change.path.endsWith("/latest.md")
      if (!latest && !change.path.endsWith(`/${end.slice(0, 10)}.md`)) {
        throw new Error("Dated digest path must match the UTC window end")
      }
      if (text && digestEnd(text) > end) return { state: "unchanged" }
      return text === change.content ? { state: "unchanged" } : { state: "changed", text: change.content }
    }
    if (change.path === TLS_STATE_PATH && change.key === "tls/state" && change.method === "observe:import") {
      parseTlsState(change.content)
      return text === change.content ? { state: "unchanged" } : { state: "changed", text: change.content }
    }
    if (change.path === "signals.json" && change.key === "signals/registry" && isAgent(change.method)) {
      parseSignals(change.content)
      return text === change.content ? { state: "unchanged" } : { state: "changed", text: change.content }
    }
    if (!/^lists\/(?:[a-z0-9][a-z0-9-]*\/)+\d{4}-\d{2}-\d{2}\.json$/.test(change.path)) {
      throw new Error("Snapshot path must be a dated JSON file under lists/")
    }
    JSON.parse(change.content)
    return text === change.content ? { state: "unchanged" } : { state: "changed", text: change.content }
  }
  if (change.op === "add-entry") {
    if (change.entry.key_exchange.inference || change.entry.signatures.inference) {
      throw new Error("New entries cannot include dependency inference provenance")
    }
    if (text !== undefined) return { state: "exists" }
    const rendered = renderNewEntry(change.entry, entryProse(change.body ?? change.entry.summary, change.entry))
    const entry = validateEntry(rendered, change)
    const green = greenEvidenceProblems(entry)
    if (green.length) throw new Error(green.join("\n"))
    return { state: "changed", text: rendered, entry }
  }
  if (text === undefined) throw new Error("Entry does not exist")
  return patchEntry(text, change, allowPendingSetup, additionalStatusNote,
    validatedInference && change.method === DEPENDENCY_INFERENCE_METHOD)
}
