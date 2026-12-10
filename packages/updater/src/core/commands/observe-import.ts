import { isRecord } from "../../../../../scripts/schema"
import { DAY_MS, EARLY_START_MS, copyObservation, isObservation, isOptedOut, newObservations, observationPath, type TlsObservation } from "../observations"
import { PROBE_PORT } from "../probe-address"
import { capStatusChanges, linkedEntries, seriesFlags, seriesStatusChanges } from "../tls-promotion"
import {
  GENERATION, OBSERVER_SOURCE, TLS_STATE_PATH, encodeTlsState, evaluateTlsHistory, isWorkerVantage, type TlsStateFile,
} from "../tls-state"
import type { CatalogInput, Change, RunResult } from "../types"
import type { ObserveConfig } from "./observe"

export const IMPORT_LIMITS = {
  pages: 50,
  rowsPerPage: 200,
  /** A run with more new rows than this fails. Twelve reviewed hosts produce about 36 a day. */
  rowsPerRun: 2000,
  /** One claim per host per UTC day: three profiles, with room for one repeated sequence. */
  rowsPerHostDay: 6,
  /** All rows of one host's daily sequence fall inside this window. */
  sequenceSpanMs: 10 * 60_000,
  /** A run that starts before midnight can finish shortly after it. */
  afterMidnightMs: 2 * 3_600_000,
  /** Sequence numbers may skip a little; a larger jump means the ledger is not what we read before. */
  cursorSlack: 100,
  flagsPerRun: 20,
  pageBytes: 1_000_000,
  futureMs: 5 * 60_000,
  pastMs: 45 * DAY_MS,
  timeoutMs: 15_000,
} as const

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
  if (!isRecord(value) || Object.keys(value).sort().join() !== "cursor,generation,more,observations" ||
    !Array.isArray(value.observations) || value.observations.length > IMPORT_LIMITS.rowsPerPage ||
    typeof value.generation !== "string" || !GENERATION.test(value.generation) ||
    typeof value.more !== "boolean" || typeof value.cursor !== "number" || !Number.isSafeInteger(value.cursor) ||
    value.cursor < since || (value.observations.length === 0) !== (value.cursor === since) ||
    (value.more && value.observations.length === 0)) throw new Error("Invalid observation page")
  if (value.cursor - since > value.observations.length + IMPORT_LIMITS.cursorSlack) {
    throw new Error(`Observer cursor jumped from ${since} to ${value.cursor}; check the ledger before resetting the cursor`)
  }
  return { cursor: value.cursor, generation: value.generation, more: value.more, observations: value.observations as unknown[] }
}

const runDay = (row: TlsObservation) => row.run_date ?? row.observed_at.slice(0, 10)

/**
 * Checks one Worker row and rebuilds it from the known fields. Throws on anything outside the reviewed
 * contract so the run fails closed. Returns "stale" for rows older than the import window, which are
 * skipped while the cursor still advances.
 */
export function vetImportedRow(row: unknown, reviewed: ReadonlySet<string>, now: number): TlsObservation | "stale" {
  if (!isObservation(row)) throw new Error("Imported row does not match the observation schema")
  const time = Date.parse(row.observed_at)
  if (!reviewed.has(row.host)) throw new Error(`Imported row names an unreviewed host: ${row.host}`)
  if (row.port !== PROBE_PORT) throw new Error("Imported row uses a port other than 443")
  if (!isWorkerVantage(row.vantage)) throw new Error("Imported row is not from a Worker vantage")
  if (!WORKER_IMPLEMENTATION.test(row.implementation)) throw new Error("Imported row lacks a pinned updater revision")
  if (row.entries.length) throw new Error("Imported rows must not name catalog entries")
  if (row.kind !== undefined) throw new Error("The Worker cannot produce completed, authenticated observations")
  if (time > now + IMPORT_LIMITS.futureMs) throw new Error("Imported row timestamp is in the future")
  const day = runDay(row)
  const sinceDay = time - Date.parse(day)
  if (sinceDay < -EARLY_START_MS || sinceDay >= DAY_MS + IMPORT_LIMITS.afterMidnightMs) {
    throw new Error("Imported row does not fall inside its claimed UTC day")
  }
  if (time < now - IMPORT_LIMITS.pastMs) return "stale"
  return copyObservation(row)
}

/** Each host has at most one short Worker sequence per claimed UTC day. */
function checkDailyShape(host: string, rows: readonly TlsObservation[], touched: ReadonlySet<string>) {
  for (const [day, group] of Map.groupBy(rows.filter(({ vantage }) => isWorkerVantage(vantage)), runDay)) {
    if (!touched.has(day)) continue
    const times = group.map(({ observed_at }) => Date.parse(observed_at))
    if (group.length > IMPORT_LIMITS.rowsPerHostDay) throw new Error(`Too many Worker rows for ${host} on ${day}`)
    if (Math.max(...times) - Math.min(...times) > IMPORT_LIMITS.sequenceSpanMs) {
      throw new Error(`Worker rows for ${host} on ${day} do not form one daily sequence`)
    }
  }
}

/** Keeps the flag count bounded. The excess is summarized in one flag. */
export function capFlags(changes: Change[], date: string, cap = IMPORT_LIMITS.flagsPerRun): Change[] {
  const flags = changes.filter(({ op }) => op === "flag").toSorted((a, b) => a.key.localeCompare(b.key))
  if (flags.length <= cap) return changes
  const kept = new Set(flags.slice(0, cap - 1))
  const first = flags[cap - 1]!
  const held = flags.length - kept.size
  const summary: Change = first.op === "flag" && "flag" in first ? { ...first, flag: { ...first.flag, observed: `flag-cap:${date}`,
    summary: `${held} observation flags were held back in this import, starting with this entry. Review observations/tls-state.json.` } } : first
  return [...changes.filter((change) => change.op !== "flag" || kept.has(change)), summary]
}

export async function importObservations(input: ImportInput, deps: ImportDeps): Promise<RunResult & { state: TlsStateFile }> {
  if (!OBSERVER_SOURCE.test(input.source)) {
    throw new Error("Use the observer's workers.dev or doesitquantum.com origin ending in /v1/observations")
  }
  const result: RunResult = { changes: [], skipped: [], errors: [], cursor: null, sources_succeeded: 0 }
  const reviewed = new Set(input.config.targets.map(({ host }) => host))
  const sameSource = input.state.source === input.source
  let cursor = sameSource ? input.state.cursor : 0
  let generation = sameSource ? input.state.generation : null
  const imported: TlsObservation[] = []
  let received = 0
  for (let pages = 0; pages < IMPORT_LIMITS.pages; pages++) {
    const url = `${input.source}?since=${cursor}`
    const response = await deps.fetch(url, { redirect: "manual", signal: AbortSignal.timeout(IMPORT_LIMITS.timeoutMs),
      headers: { Accept: "application/json" } })
    if (response.status !== 200) throw new Error(`Observer returned HTTP ${response.status}`)
    const page = parsePage(await boundedText(response), cursor)
    if (generation !== null && page.generation !== generation) {
      throw new Error(`Observer ledger generation changed from ${generation} to ${page.generation}. ` +
        "Reset cursor and generation in observations/tls-state.json as described in the deploy notes.")
    }
    generation = page.generation
    received += page.observations.length
    if (received > IMPORT_LIMITS.rowsPerRun) throw new Error("Observer returned more rows than one import accepts")
    result.sources_succeeded++
    for (const value of page.observations) {
      const row = vetImportedRow(value, reviewed, deps.now())
      if (row === "stale") {
        result.skipped.push({ key: isRecord(value) ? String(value.host) : "unknown", reason: "older than the import window" })
        continue
      }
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
  const flags: Change[] = []
  const statusChanges: Change[] = []
  for (const [host, rows] of Map.groupBy(imported, ({ host }) => host)) {
    const previous = hosts.get(host) ?? []
    const added = newObservations(previous, rows)
    if (!added.length) continue
    const history = [...previous, ...added].toSorted((a, b) => a.observed_at.localeCompare(b.observed_at))
    checkDailyShape(host, history, new Set(added.map(runDay)))
    const url = `https://${host}/`
    result.changes.push({ op: "append-observations", key: `tls/${host}`, path: observationPath(host), method: "observe:tls",
      evidence: added.map(({ observed_at }) => ({ url, retrieved_at: observed_at })), observations: added })
    hosts.set(host, history)
    const series = { host, history, entries: linkedEntries(input.catalog, host), date: input.date,
      before: evaluateTlsHistory(previous, input.date), after: evaluateTlsHistory(history, input.date) }
    flags.push(...seriesFlags(series))
    statusChanges.push(...seriesStatusChanges(series))
  }
  result.changes.push(...capFlags([...flags, ...capStatusChanges(statusChanges)], input.date))

  const state: TlsStateFile = { version: 1, source: input.source, generation, cursor, updated: input.date, hosts: {} }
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
