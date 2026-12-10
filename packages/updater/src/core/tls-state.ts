import { DAY_MS, PROFILE_ORDER, type TlsObservation } from "./observations"

export const isWorkerVantage = (value: string) => /^cf-worker:[A-Z]{3}$/.test(value)

export interface EndpointObservation {
  cadence: "daily" | "weekly"
  runner: "worker" | "local-runner"
  last_checked: string
  preference: "unconfirmed" | "hybrid-confirmed" | "classical-observed" | "needs-info"
  confirmed_since: string | null
  classical_since: string | null
  cadence_restored: string | null
  vantages: string[]
}

export function cadenceDue(state: EndpointObservation | undefined, day: string) {
  return state?.cadence !== "weekly" || Date.parse(day) - Date.parse(state.last_checked) >= 7 * DAY_MS
}

const isMixed = (row: TlsObservation) => row.probe === "preference"
const accepted = (row: TlsObservation, group: string) =>
  row.tls_version === "1.3" && (row.outcome === `hrr:${group}` || row.outcome === `server-hello:${group}`)
const hybrid = (row: TlsObservation) => accepted(row, "X25519MLKEM768")
const classical = (row: TlsObservation) => accepted(row, "X25519") || accepted(row, "P-256")
const connectFailure = (row: TlsObservation) => row.failure_stage === "connect" &&
  (row.outcome === "refused" || row.outcome === "timeout")

type DayProfile = "hybrid" | "classical" | "transient" | "inconclusive"

function classifyVantage(rows: TlsObservation[]): DayProfile {
  const profiles = Map.groupBy(rows, ({ probe }) => probe)
  if (!PROFILE_ORDER.every((profile) => profiles.get(profile)?.length === 1)) return "inconclusive"
  const [pq, control, mixed] = PROFILE_ORDER.map((profile) => profiles.get(profile)![0]!)
  if (!pq || !control || !mixed) return "inconclusive"
  if (rows.every(connectFailure)) return "transient"

  const controlsPassed = (classical(control) || connectFailure(control)) &&
    (pq.offered_groups.some((group) => accepted(pq, group)) || connectFailure(pq))
  if (hybrid(mixed) && controlsPassed) return "hybrid"
  if (connectFailure(mixed) && controlsPassed) return "transient"

  const sameAddress = mixed.ip !== null && control.ip === mixed.ip && pq.ip === mixed.ip
  if (classical(mixed) && classical(control) && sameAddress &&
    (pq.outcome === "alert:handshake_failure" || pq.outcome === "alert:insufficient_security")) return "classical"
  return "inconclusive"
}

function dailyEvidence(rows: TlsObservation[]) {
  const samples = [...Map.groupBy(rows, ({ vantage }) => vantage)].map(([vantage, lines]) =>
    ({ vantage, profile: classifyVantage(lines) }))
  return {
    samples,
    classical: rows.some((row) => isMixed(row) && classical(row)),
    workerFailed: rows.some((row) => isWorkerVantage(row.vantage)) &&
      rows.filter((row) => isWorkerVantage(row.vantage)).every(connectFailure),
    workerBlocked: rows.some((row) => isWorkerVantage(row.vantage) && row.failure_code === "worker-blocked"),
    tikiAnswered: rows.some((row) => row.vantage === "tiki" && isMixed(row) && (classical(row) || hybrid(row))),
  }
}

function consistentWindow(window: ReturnType<typeof dailyEvidence>[], target: "hybrid" | "classical") {
  return window.every(({ samples }) => samples.every(({ profile }) => profile === target || profile === "transient")) &&
    window.filter(({ samples }) => samples.some(({ vantage, profile }) => isWorkerVantage(vantage) && profile === target)).length >= 7
}

export function evaluateTlsHistory(history: readonly TlsObservation[], today: string): EndpointObservation | undefined {
  if (new Set(history.map(({ host, port }) => `${host}:${port}`)).size > 1) {
    throw new Error("Evaluate one TLS endpoint at a time")
  }
  const known = history.filter((row) => row.port === 443 && (row.vantage === "tiki" || isWorkerVantage(row.vantage)) &&
    row.observed_at.slice(0, 10) <= today)
  const days = [...Map.groupBy(known, ({ observed_at }) => observed_at.slice(0, 10))]
    .sort(([a], [b]) => a.localeCompare(b))
  const latest = days.at(-1)?.[0]
  if (!latest) return undefined

  let confirmed: string | null = null
  let firstClassical: string | null = null
  let restored: string | null = null
  let vantages: string[] = []
  let recent: { day: string; result: ReturnType<typeof dailyEvidence> }[] = []
  let blocked = false
  for (const [day, rows] of days) {
    const result = dailyEvidence(rows)
    recent = recent.filter(({ day: earlier }) => Date.parse(day) - Date.parse(earlier) < 10 * DAY_MS)
    recent.push({ day, result })
    const window = recent.map(({ result }) => result)
    if (result.workerFailed && result.workerBlocked) blocked = true
    if (window.filter(({ workerFailed }) => workerFailed).length >= 3 && window.some(({ tikiAnswered }) => tikiAnswered)) blocked = true

    if (confirmed && result.classical) {
      if (!firstClassical) firstClassical = day
      else {
        confirmed = null
        restored = day
        vantages = []
      }
    }
    if (!confirmed && consistentWindow(window, "hybrid")) {
      confirmed = recent.find(({ result }) => result.samples.some(({ vantage, profile }) =>
        isWorkerVantage(vantage) && profile === "hybrid"))!.day
      firstClassical = null
      restored = null
      vantages = [...new Set(window.flatMap(({ samples }) => samples
        .filter(({ profile }) => profile === "hybrid").map(({ vantage }) => vantage)))].sort()
    }
  }
  const current = recent.filter(({ day }) => Date.parse(today) - Date.parse(day) < 10 * DAY_MS).map(({ result }) => result)
  const negative = !confirmed && consistentWindow(current, "classical")
  if (negative) vantages = [...new Set(current.flatMap(({ samples }) => samples
    .filter(({ profile }) => profile === "classical").map(({ vantage }) => vantage)))].sort()

  return {
    cadence: confirmed ? "weekly" : "daily",
    runner: blocked ? "local-runner" : "worker",
    last_checked: latest,
    preference: confirmed ? "hybrid-confirmed" : negative ? "classical-observed" : restored ? "needs-info" : "unconfirmed",
    confirmed_since: confirmed,
    classical_since: firstClassical,
    cadence_restored: restored,
    vantages,
  }
}

/** Published endpoint state, written by `update observe --import` and read by the Worker. */
export interface TlsStateFile {
  version: 1
  source: string | null
  /** The observer database's generation id; a different value means the ledger was recreated. */
  generation: string | null
  cursor: number
  updated: string | null
  hosts: Record<string, EndpointObservation>
}

export const TLS_STATE_PATH = "observations/tls-state.json"
export const emptyTlsState = (): TlsStateFile => ({ version: 1, source: null, generation: null, cursor: 0, updated: null, hosts: {} })

/** The observer's own workers.dev hostname or the project's domain. No IP literals or localhost. */
export const OBSERVER_SOURCE =
  /^https:\/\/(?:does-it-quantum-tls-observer\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.workers\.dev|(?:[a-z0-9-]{1,63}\.)?doesitquantum\.com)\/v1\/observations$/
export const GENERATION = /^[a-f0-9]{32}$/

const DATE = /^\d{4}-\d\d-\d\d$/
const nullableDate = (value: unknown) => value === null || (typeof value === "string" && DATE.test(value))
const keys = (value: object, expected: string) => Object.keys(value).sort().join() === expected

function isEndpointObservation(value: unknown): value is EndpointObservation {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false
  const row = value as Record<string, unknown>
  return keys(row, "cadence,cadence_restored,classical_since,confirmed_since,last_checked,preference,runner,vantages") &&
    (row.cadence === "daily" || row.cadence === "weekly") &&
    (row.runner === "worker" || row.runner === "local-runner") &&
    typeof row.last_checked === "string" && DATE.test(row.last_checked) &&
    ["unconfirmed", "hybrid-confirmed", "classical-observed", "needs-info"].includes(String(row.preference)) &&
    nullableDate(row.confirmed_since) && nullableDate(row.classical_since) && nullableDate(row.cadence_restored) &&
    Array.isArray(row.vantages) && row.vantages.length <= 64 &&
    row.vantages.every((vantage) => typeof vantage === "string" && (vantage === "tiki" || isWorkerVantage(vantage)))
}

export function parseTlsState(text: string): TlsStateFile {
  const value: unknown = JSON.parse(text)
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw new Error("Invalid TLS state")
  const state = value as Record<string, unknown>
  const hosts = state.hosts
  if (!keys(state, "cursor,generation,hosts,source,updated,version") || state.version !== 1 ||
    !(state.source === null || (typeof state.source === "string" && OBSERVER_SOURCE.test(state.source))) ||
    !(state.generation === null || (typeof state.generation === "string" && GENERATION.test(state.generation))) ||
    typeof state.cursor !== "number" || !Number.isSafeInteger(state.cursor) || state.cursor < 0 ||
    !nullableDate(state.updated) || typeof hosts !== "object" || hosts === null || Array.isArray(hosts) ||
    Object.keys(hosts).length > 1000 ||
    !Object.entries(hosts).every(([host, row]) => /^[a-z0-9.-]{1,253}$/.test(host) && isEndpointObservation(row))) {
    throw new Error("Invalid TLS state")
  }
  return value as TlsStateFile
}

export function encodeTlsState(state: TlsStateFile): string {
  const hosts = Object.fromEntries(Object.keys(state.hosts).sort().map((host) => [host, state.hosts[host]]))
  return `${JSON.stringify({ ...state, hosts }, null, 2)}\n`
}

/** The Worker skips hosts that only answer the native runner. */
export function workerOwnsHost(state: TlsStateFile, host: string) {
  return state.hosts[host]?.runner !== "local-runner"
}
