import { catalogKey } from "../../../../scripts/product"
import { calendarDate, isRecord, nonEmpty } from "../../../../scripts/schema"
import { TLS_GROUPS, TLS_PROFILES, type TlsProfile } from "../../../cli/src/tls-hello"

export interface TlsObservation {
  host: string
  port: number
  ip: string | null
  sni: string
  probe: TlsProfile
  offered_groups: string[]
  outcome: string
  tls_version: string | null
  observed_at: string
  implementation: string
  vantage: string
  entries: string[]
  run_date?: string
  failure_stage?: "resolve" | "connect" | "hello"
  failure_code?: "worker-blocked" | "dns-failed"
  /**
   * Absent for the early-flight probe, which stops at the first server flight. A future runner that
   * completes and authenticates the handshake records `completed_authenticated`. Only those rows can
   * support an automatic catalog status change. Nothing produces them yet.
   */
  kind?: "completed_authenticated"
}

export const DAY_MS = 86_400_000
export const PROFILE_ORDER: readonly TlsProfile[] = ["pq-only", "classical-only", "preference"]

export function probeHostname(host: unknown): host is string {
  return typeof host === "string" && host.length <= 253 &&
    /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(host) &&
    !/(?:^|\.)(?:local|localhost|internal|invalid|onion|home\.arpa)$/.test(host)
}

export function observationPath(host: string) {
  return `observations/tls/${host}.jsonl`
}

export function isOptedOut(host: string, domains: readonly string[]) {
  return domains.some((value) => {
    const domain = value.toLowerCase()
    return host === domain || host.endsWith(`.${domain}`)
  })
}

export function isObservation(value: unknown): value is TlsObservation {
  if (!isRecord(value) || !probeHostname(value.host) || value.sni !== value.host ||
    typeof value.port !== "number" || !Number.isInteger(value.port) || value.port < 1 || value.port > 65535 ||
    !(value.ip === null || (typeof value.ip === "string" && /^[a-f0-9:.]+$/i.test(value.ip))) ||
    !PROFILE_ORDER.some((profile) => profile === value.probe) ||
    !Array.isArray(value.entries) || !value.entries.every(catalogKey) ||
    !nonEmpty(value.outcome) || !/^(?:(?:hrr|server-hello):[a-z0-9.-]+|alert:[a-z0-9_-]+|timeout|refused|closed|invalid)$/i.test(value.outcome) ||
    !(value.tls_version === null || (typeof value.tls_version === "string" && /^(?:SSL 3\.0|1\.[0-3]|0x[0-9a-f]+)$/.test(value.tls_version))) ||
    typeof value.observed_at !== "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(value.observed_at) ||
    !Number.isFinite(Date.parse(value.observed_at)) || new Date(value.observed_at).toISOString() !== value.observed_at ||
    (value.run_date !== undefined && (!calendarDate(value.run_date) ||
      value.run_date > value.observed_at.slice(0, 10) ||
      Date.parse(value.observed_at) - Date.parse(value.run_date) >= 2 * DAY_MS)) ||
    (value.failure_stage !== undefined && (typeof value.failure_stage !== "string" ||
      !["resolve", "connect", "hello"].includes(value.failure_stage) ||
      !["timeout", "refused", "closed", "invalid"].includes(value.outcome))) ||
    (value.failure_code !== undefined && !(
      (value.failure_code === "worker-blocked" && value.failure_stage === "connect" && value.outcome === "refused") ||
      (value.failure_code === "dns-failed" && value.failure_stage === "resolve"))) ||
    (value.kind !== undefined && (value.kind !== "completed_authenticated" || value.tls_version !== "1.3" ||
      typeof value.outcome !== "string" || !value.outcome.startsWith("server-hello:"))) ||
    typeof value.implementation !== "string" || !/^[a-z0-9-]+@[a-z0-9.-]+$/.test(value.implementation) ||
    typeof value.vantage !== "string" || !/^[a-z0-9-]+(?::[a-z0-9-]+)?$/i.test(value.vantage)) return false
  const profile = PROFILE_ORDER.find((profile) => profile === value.probe)!
  const offered = TLS_PROFILES[profile].map((group) => TLS_GROUPS[group])
  const groups = value.offered_groups
  return Array.isArray(groups) && groups.length === offered.length && offered.every((group, index) => group === groups[index])
}

export function readObservations(text: string, host?: string): TlsObservation[] {
  return text.split(/\r?\n/).flatMap((line, index) => {
    if (!line.trim()) return []
    const row: unknown = JSON.parse(line)
    if (!isObservation(row) || (host && row.host !== host)) throw new Error(`Invalid TLS observation at line ${index + 1}`)
    return [row]
  })
}

function observationKey(row: TlsObservation): string {
  return JSON.stringify([row.host, row.port, row.probe, row.vantage, row.observed_at])
}

export function newObservations(previous: readonly TlsObservation[], samples: readonly TlsObservation[]): TlsObservation[] {
  const seen = new Set(previous.map(observationKey))
  return samples.toSorted((a, b) => a.observed_at.localeCompare(b.observed_at)).filter((row) => {
    const key = observationKey(row)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}
