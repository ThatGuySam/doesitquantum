import { catalogKey } from "./product"
import { calendarDate, httpsUrl, isRecord, isStatus, nonEmpty, sameValue, utcTimestamp, type Entry, type Status } from "./schema"

const kinds = [
  "quote-missing", "source-unreachable", "vendor-table-contradicts", "handshake-contradicts",
  "release-mentions-pq", "setup-required", "classification-changed", "upgrade-candidate",
] as const
const severities = ["info", "review", "revoke-candidate"] as const
const states = ["open", "resolved", "dismissed", "revoked"] as const
export const DEPENDENCY_INFERENCE_METHOD = "infer:dependency-default"
export const DEPENDENCY_INFERENCE_SIGNAL = "dependency-default-v1"

export interface FlagDetails {
  kind: (typeof kinds)[number]
  severity: (typeof severities)[number]
  signal: string
  observed: string
  entry_status: Status
  summary: string
}

export interface FlagRecord extends FlagDetails {
  id: string
  key: string
  capability: "key_exchange" | "signatures"
  state: (typeof states)[number]
  opened: string
  opened_at?: string
  method: string
  evidence: { url: string; retrieved_at: string; sha256?: string }[]
  reason?: string
  from?: Status
  to?: Status
}

export function isFlagDetails(value: unknown): value is FlagDetails {
  return isRecord(value) && (kinds as readonly unknown[]).includes(value.kind) &&
    (severities as readonly unknown[]).includes(value.severity) &&
    typeof value.signal === "string" && /^[a-z0-9][a-z0-9._-]*$/.test(value.signal) &&
    nonEmpty(value.observed) && nonEmpty(value.summary) && isStatus(value.entry_status)
}

export function flagIdentity(key: string, capability: FlagRecord["capability"], flag: FlagDetails): string {
  return [key, capability, flag.kind, flag.signal, flag.observed].join("|")
}

export function isFlagId(value: unknown): value is string {
  return typeof value === "string" && /^[a-f0-9]{16}$/.test(value)
}

function isFlagRecord(value: unknown): value is FlagRecord {
  if (!isRecord(value) || !isFlagDetails(value) || !isFlagId(value.id) || !catalogKey(value.key) ||
    (value.capability !== "key_exchange" && value.capability !== "signatures") ||
    !(states as readonly unknown[]).includes(value.state) || !calendarDate(value.opened) || !nonEmpty(value.method) ||
    (value.opened_at !== undefined && (!utcTimestamp(value.opened_at) || !value.opened_at.startsWith(value.opened))) ||
    !Array.isArray(value.evidence) || !value.evidence.length || !value.evidence.every((receipt) =>
      isRecord(receipt) && httpsUrl(receipt.url) && typeof receipt.retrieved_at === "string" &&
      Number.isFinite(Date.parse(receipt.retrieved_at)) &&
      (receipt.sha256 === undefined || (typeof receipt.sha256 === "string" && /^[a-f0-9]{64}$/.test(receipt.sha256))))) return false
  if (value.state === "revoked") return isStatus(value.from) && isStatus(value.to) && value.from !== value.to
  if (value.state === "resolved" || value.state === "dismissed") {
    return nonEmpty(value.reason) && !/[\r\n]/.test(value.reason) &&
      (/^agent:\s*\S/.test(value.method) || (value.state === "resolved" &&
        value.signal === DEPENDENCY_INFERENCE_SIGNAL && value.method === DEPENDENCY_INFERENCE_METHOD))
  }
  return true
}

export function parseFlags(text: string): FlagRecord[] {
  return text.split(/\r?\n/).flatMap((line, index) => {
    if (!line.trim()) return []
    const value: unknown = JSON.parse(line)
    if (!isFlagRecord(value)) throw new Error(`flags.jsonl:${index + 1}: invalid flag record`)
    return [value]
  })
}

export function latestFlags(records: Iterable<FlagRecord>): Map<string, FlagRecord> {
  return new Map(Array.from(records, (record) => [record.id, record]))
}

export function openFlags(records: Iterable<FlagRecord>): ReadonlyMap<string, FlagRecord[]> {
  return Map.groupBy([...latestFlags(records).values()].filter(({ state }) => state === "open"), ({ key }) => key)
}

export type OpenFlagIndex = ReturnType<typeof openFlags>

export function activeFlagForEntry(flag: FlagRecord, entry: Entry): boolean {
  if (flag.state !== "open") return false
  if (flag.signal !== DEPENDENCY_INFERENCE_SIGNAL) return true
  if (flag.kind !== "classification-changed" || flag.key !== `${entry.ecosystem}/${entry.id}`) return false
  const current = entry[flag.capability]
  if (current.status !== "not-pq" || !current.inference) return false
  try {
    const snapshot: unknown = JSON.parse(flag.observed)
    return isRecord(snapshot) && snapshot.scope === current.inference.scope && snapshot.target === current.inference.target &&
      sameValue(snapshot.written, current)
  } catch {
    return false
  }
}

export function reviewInference(entry: Entry, flags: readonly FlagRecord[]): Entry {
  const reviewed = { ...entry }
  for (const capability of ["key_exchange", "signatures"] as const) {
    if (entry[capability].inference && !flags.some((flag) => flag.capability === capability &&
      flag.signal === DEPENDENCY_INFERENCE_SIGNAL && activeFlagForEntry(flag, entry))) {
      const { inference: _stale, ...remaining } = entry[capability]
      reviewed[capability] = remaining
    }
  }
  return reviewed
}

export function flagMark(flags: readonly FlagRecord[] | undefined): string {
  return flags?.some(({ severity }) => severity !== "info") ? " ⚑" : ""
}

export function appendFlags(text: string, records: FlagRecord[]): string {
  if (!records.length) return text
  const sorted = records.toSorted((a, b) =>
    (a.opened < b.opened ? -1 : a.opened > b.opened ? 1 : 0) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))
  const prefix = text && !text.endsWith("\n") ? `${text}\n` : text
  return prefix + sorted.map((record) => `${JSON.stringify(record)}\n`).join("")
}
