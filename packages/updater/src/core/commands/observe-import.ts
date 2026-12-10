import { isRecord } from "../../../../../scripts/schema"
import { isObservation, isOptedOut, newObservations, observationPath, type TlsObservation } from "../observations"
import { PROBE_PORT } from "../probe-address"
import { capStatusChanges, linkedEntries, seriesFlags, seriesStatusChanges } from "../tls-promotion"
import { encodeTlsState, evaluateTlsHistory, isWorkerVantage, TLS_STATE_PATH, type TlsStateFile } from "../tls-state"
import type { CatalogInput, Change, RunResult } from "../types"
import type { ObserveConfig } from "./observe"

export const IMPORT_LIMITS = {
  pages: 50,
  rowsPerPage: 200,
  pageBytes: 1_000_000,
  futureMs: 5 * 60_000,
  pastMs: 45 * 86_400_000,
  timeoutMs: 15_000,
} as const

const SOURCE = /^https:\/\/[a-z0-9](?:[a-z0-9.-]{0,251}[a-z0-9])?\/v1\/observations$/
const WORKER_IMPLEMENTATION = /^ts-raw@[a-f0-9]{40}$/

export interface ImportInput {
  catalog: CatalogInput[]
  config: ObserveConfig
  state: TlsStateFile
  history: ReadonlyMap<string, readonly TlsObservation[]>
  source: string
  date: string
}

export interface ImportDeps {
  fetch: (input: string | URL | Request, init?: RequestInit) => Promise<Response>
  now: () => number
}

async function boundedText(response: Response) {
  const reader = response.body?.getReader()
  if (!reader) return ""
  const decoder = new TextDecoder("utf-8", { fatal: true })
  let text = ""
  let size = 0
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) return text + decoder.decode()
      size += value.byteLength
      if (size > IMPORT_LIMITS.pageBytes) throw new Error("Observation page exceeds the size limit")
      text += decoder.decode(value, { stream: true })
    }
  } finally {
    await reader.cancel().catch(() => {})
  }
}

export function parsePage(text: string, since: number) {
  const value: unknown = JSON.parse(text)
  if (!isRecord(value) || Object.keys(value).sort().join() !== "cursor,more,observations" ||
    !Array.isArray(value.observations) || value.observations.length > IMPORT_LIMITS.rowsPerPage ||
    typeof value.more !== "boolean" || typeof value.cursor !== "number" || !Number.isSafeInteger(value.cursor) ||
    value.cursor < since || (value.observations.length === 0) !== (value.cursor === since) ||
    (value.more && value.observations.length === 0)) throw new Error("Invalid observation page")
  return { cursor: value.cursor, more: value.more, observations: value.observations as unknown[] }
}

/** Checks one Worker row. Throws on anything outside the reviewed contract so the run fails closed. */
export function vetImportedRow(row: unknown, reviewed: ReadonlySet<string>, now: number): TlsObservation {
  if (!isObservation(row)) throw new Error("Imported row does not match the observation schema")
  const time = Date.parse(row.observed_at)
  if (!reviewed.has(row.host)) throw new Error(`Imported row names an unreviewed host: ${row.host}`)
  if (row.port !== PROBE_PORT) throw new Error("Imported row uses a port other than 443")
  if (!isWorkerVantage(row.vantage)) throw new Error("Imported row is not from a Worker vantage")
  if (!WORKER_IMPLEMENTATION.test(row.implementation)) throw new Error("Imported row lacks a pinned updater revision")
  if (row.entries.length) throw new Error("Imported rows must not name catalog entries")
  if (row.kind !== undefined) throw new Error("The Worker cannot produce completed, authenticated observations")
  if (time > now + IMPORT_LIMITS.futureMs || time < now - IMPORT_LIMITS.pastMs) throw new Error("Imported row timestamp is out of range")
  if (row.run_date !== undefined && row.run_date !== row.observed_at.slice(0, 10)) throw new Error("Imported row has a mismatched run date")
  return row
}

export async function importObservations(input: ImportInput, deps: ImportDeps): Promise<RunResult & { state: TlsStateFile }> {
  if (!SOURCE.test(input.source)) throw new Error("Use an HTTPS observer origin ending in /v1/observations")
  const result: RunResult = { changes: [], skipped: [], errors: [], cursor: null, sources_succeeded: 0 }
  const reviewed = new Set(input.config.targets.map(({ host }) => host))
  let cursor = input.state.source === input.source ? input.state.cursor : 0
  const imported: TlsObservation[] = []
  for (let pages = 0; ; pages++) {
    if (pages >= IMPORT_LIMITS.pages) break
    const url = `${input.source}?since=${cursor}`
    const response = await deps.fetch(url, { redirect: "error", signal: AbortSignal.timeout(IMPORT_LIMITS.timeoutMs),
      headers: { Accept: "application/json" } })
    if (!response.ok) throw new Error(`Observer returned HTTP ${response.status}`)
    const page = parsePage(await boundedText(response), cursor)
    result.sources_succeeded++
    for (const value of page.observations) {
      const row = vetImportedRow(value, reviewed, deps.now())
      if (isOptedOut(row.host, input.config.opt_out)) {
        result.skipped.push({ key: row.host, reason: "host opted out" })
        continue
      }
      imported.push({ ...row, entries: linkedEntries(input.catalog, row.host).map(({ key }) => key).sort() })
    }
    cursor = page.cursor
    if (!page.more) break
  }

  const hosts = new Map<string, TlsObservation[]>()
  for (const [host, rows] of input.history) hosts.set(host, rows.filter(({ port }) => port === PROBE_PORT))
  const statusChanges: Change[] = []
  for (const [host, rows] of Map.groupBy(imported, ({ host }) => host)) {
    const previous = hosts.get(host) ?? []
    const added = newObservations(previous, rows)
    if (!added.length) continue
    const url = `https://${host}/`
    result.changes.push({ op: "append-observations", key: `tls/${host}`, path: observationPath(host), method: "observe:tls",
      evidence: added.map(({ observed_at }) => ({ url, retrieved_at: observed_at })), observations: added })
    const history = [...previous, ...added].toSorted((a, b) => a.observed_at.localeCompare(b.observed_at))
    hosts.set(host, history)
    const series = { host, history, entries: linkedEntries(input.catalog, host), date: input.date,
      before: evaluateTlsHistory(previous, input.date), after: evaluateTlsHistory(history, input.date) }
    result.changes.push(...seriesFlags(series))
    statusChanges.push(...seriesStatusChanges(series))
  }
  result.changes.push(...capStatusChanges(statusChanges))

  const state: TlsStateFile = { version: 1, source: input.source, cursor, updated: input.date, hosts: {} }
  for (const [host, rows] of hosts) {
    if (isOptedOut(host, input.config.opt_out)) continue
    const endpoint = evaluateTlsHistory(rows, input.date)
    if (endpoint) state.hosts[host] = endpoint
  }
  result.changes.push({ op: "write-file", key: "tls/state", path: TLS_STATE_PATH, method: "observe:import",
    evidence: [{ url: input.source, retrieved_at: new Date(deps.now()).toISOString() }], content: encodeTlsState(state) })
  result.cursor = String(cursor)
  return { ...result, state }
}
