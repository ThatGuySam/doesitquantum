import { greenEvidenceProblems, type Capability, type Entry, type Status } from "../../../../scripts/schema"
import type { FlagDetails } from "../../../../scripts/flags"
import { DAY_MS, observationPath, type TlsObservation } from "./observations"
import { PROBE_PORT } from "./probe-address"
import { evaluateTlsHistory, type EndpointObservation } from "./tls-state"
import type { CatalogInput, Change } from "./types"

export const SERIES_METHOD = "observe:tls-series"
export const MAX_AUTOMATIC_STATUS_CHANGES = 5
const FLAG_METHOD = "observe:tls"

/** Transitions an observation series may apply, and only to `key_exchange`. */
export const SERIES_TRANSITIONS: readonly (readonly [Status, Status])[] = [
  ["unknown", "pq-default"], ["needs-info", "pq-default"],
  ["unknown", "not-pq"], ["needs-info", "not-pq"],
  ["pq-default", "needs-info"], ["not-pq", "needs-info"],
]

export const logUrl = (host: string) => `https://github.com/ThatGuySam/doesitquantum/blob/main/${observationPath(host)}`

/** Entries whose `check` field names this endpoint. */
export function linkedEntries(catalog: readonly CatalogInput[], host: string) {
  return catalog.filter(({ entry }) => (entry.check ?? []).some((check) =>
    check.kind === "tls" && check.host.toLowerCase() === host && check.port === PROBE_PORT))
}

/**
 * An entry is scoped to one endpoint when it is a service entry whose only check is this host and it
 * has no separate scopes. A series never changes a whole product from one endpoint.
 */
export function endpointScoped(entry: Entry, host: string) {
  const checks = entry.check ?? []
  return entry.kind === "cloud-service" && !(entry.scopes?.length) && checks.length === 1 &&
    checks[0]!.kind === "tls" && checks[0]!.host.toLowerCase() === host && checks[0]!.port === PROBE_PORT
}

export interface SeriesInput {
  host: string
  history: readonly TlsObservation[]
  before: EndpointObservation | undefined
  after: EndpointObservation | undefined
  entries: readonly CatalogInput[]
  date: string
}

function flag(item: CatalogInput, host: string, retrievedAt: string, details: Omit<FlagDetails, "signal" | "entry_status">): Change {
  return { op: "flag", key: item.key, path: item.path, method: FLAG_METHOD, capability: "key_exchange",
    evidence: [{ url: logUrl(host), retrieved_at: retrievedAt }],
    flag: { ...details, signal: `tls-${host}-${PROBE_PORT}`, entry_status: item.entry.key_exchange.status } }
}

/** Review flags for changes in the early-flight endpoint state. They never change a status. */
export function seriesFlags({ host, before, after, entries, history }: SeriesInput): Change[] {
  if (!after) return []
  const retrievedAt = history.reduce((latest, { observed_at }) => observed_at > latest ? observed_at : latest, "")
  const scope = "The early TLS probe stops before authentication, so this flag does not change the catalog status."
  return entries.flatMap((item) => {
    const status = item.entry.key_exchange.status
    if (status === "not-applicable") return []
    const changes: Change[] = []
    if (after.confirmed_since && after.confirmed_since !== before?.confirmed_since && status !== "pq-default") {
      changes.push(flag(item, host, retrievedAt, { kind: "upgrade-candidate", severity: "review",
        observed: `hybrid-confirmed:${after.confirmed_since}`,
        summary: `${host} selected a hybrid post-quantum group on 7 UTC days in 10 since ${after.confirmed_since}. ${scope}` }))
    }
    if (after.classical_since && after.classical_since !== before?.classical_since) {
      changes.push(flag(item, host, retrievedAt, { kind: "handshake-contradicts",
        severity: status === "pq-default" ? "revoke-candidate" : "review",
        observed: `classical-after-confirmation:${after.classical_since}`,
        summary: `${host} selected a classical group on ${after.classical_since} after hybrid confirmation. ${scope}` }))
    }
    if (after.cadence_restored && after.cadence_restored !== before?.cadence_restored) {
      changes.push(flag(item, host, retrievedAt, { kind: "handshake-contradicts",
        severity: status === "pq-default" ? "revoke-candidate" : "review",
        observed: `confirmation-withdrawn:${after.cadence_restored}`,
        summary: `${host} selected a classical group on a second day, ${after.cadence_restored}. Daily checks resumed. ${scope}` }))
    }
    if (after.preference === "classical-observed" && before?.preference !== "classical-observed") {
      changes.push(status === "pq-default"
        ? flag(item, host, retrievedAt, { kind: "handshake-contradicts", severity: "revoke-candidate",
          observed: `classical-observed:${after.last_checked}`,
          summary: `${host} selected a classical group and refused a hybrid-only offer on 7 UTC days in 10. ${scope}` })
        : flag(item, host, retrievedAt, { kind: "classification-changed", severity: "info",
          observed: `classical-observed:${after.last_checked}`,
          summary: `${host} selected a classical group and refused a hybrid-only offer on 7 UTC days in 10. ${scope}` }))
    }
    return changes
  })
}

function seriesSource(host: string, date: string, quote: string) {
  return { url: logUrl(host), title: `Does It Quantum daily handshake series for ${host}`, published: null, accessed: date, quote }
}

/**
 * Status proposals from completed, authenticated handshakes only. Early-flight rows are removed before
 * the series is evaluated, so the current probe can never reach this path.
 */
export function seriesStatusChanges({ host, history, entries, date }: SeriesInput): Change[] {
  const authenticated = history.filter(row => row.kind === "completed_authenticated" &&
    row.host === host && row.observed_at.slice(0, 10) <= date)
  const state = evaluateTlsHistory(authenticated, date)
  if (!state) return []
  const url = logUrl(host)
  // Cadence confirmation persists between weekly checks. A new rating needs fresh evidence.
  const start = new Date(Date.parse(date) - 9 * DAY_MS).toISOString().slice(0, 10)
  const recent = evaluateTlsHistory(authenticated.filter(row => row.observed_at.slice(0, 10) >= start), date)
  const retrievedAt = authenticated.map(row => row.observed_at).sort().at(-1)!
  return entries.flatMap((item) => {
    const current = item.entry.key_exchange
    if (!endpointScoped(item.entry, host)) return []
    const fromSeries = current.sources.some((source) => source.url === url)
    let to: Status | undefined
    let summary = ""
    if (state.preference === "hybrid-confirmed" && (current.status === "unknown" || current.status === "needs-info")) {
      if (recent?.preference !== "hybrid-confirmed" || recent.classical_since) return []
      to = "pq-default"
      summary = `${host} completed authenticated handshakes with a hybrid post-quantum group on 7 UTC days in 10 since ${recent.confirmed_since}.`
    } else if (state.preference === "classical-observed" && (current.status === "unknown" || current.status === "needs-info")) {
      to = "not-pq"
      summary = `${host} completed classical handshakes and refused a hybrid-only offer on 7 UTC days in 10.`
    } else if (fromSeries && (current.status === "pq-default" || current.status === "not-pq") &&
      state.preference !== (current.status === "pq-default" ? "hybrid-confirmed" : "classical-observed") &&
      (state.cadence_restored || state.preference === "needs-info" || state.preference === "unconfirmed")) {
      to = "needs-info"
      summary = `${host} no longer meets the daily handshake confirmation that set this status.`
    }
    if (!to) return []
    const keyExchange: Capability = { ...current, status: to,
      algorithm: to === "pq-default" ? "X25519MLKEM768" : current.algorithm, note: summary,
      sources: fromSeries ? current.sources : [...current.sources, seriesSource(host, date, summary)] }
    if (greenEvidenceProblems({ ...item.entry, key_exchange: keyExchange }).length) return []
    return [{ op: "set", key: item.key, path: item.path, method: SERIES_METHOD,
      fields: { key_exchange: keyExchange, status_changed: date },
      changelog: { type: "status", capability: "key_exchange", from: current.status, to, summary },
      evidence: [{ url, retrieved_at: retrievedAt }] } satisfies Change]
  })
}

/** Applies the per-run cap. Status changes beyond it become review flags. */
export function capStatusChanges(changes: Change[], cap = MAX_AUTOMATIC_STATUS_CHANGES): Change[] {
  const sorted = changes.toSorted((a, b) => a.key.localeCompare(b.key))
  return sorted.map((change, index) => {
    if (index < cap || change.op !== "set" || change.changelog?.type !== "status") return change
    const note = change.changelog
    return { op: "flag", key: change.key, path: change.path, method: FLAG_METHOD, capability: "key_exchange",
      evidence: change.evidence, flag: { kind: note.to === "pq-default" ? "upgrade-candidate" : "handshake-contradicts",
        severity: "review", signal: `tls-series-${change.key.replace(/[^a-z0-9._-]/g, "-")}`,
        observed: `${note.from}->${note.to}:${change.evidence[0]?.retrieved_at.slice(0, 10)}`, entry_status: note.from,
        summary: `${note.summary} The automatic status change was deferred by the per-run cap.` } } satisfies Change
  })
}
