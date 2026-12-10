import { TLS_GROUPS, TLS_PROFILES, exchangeHello, isHybridGroup, type TlsConnect } from "../../../../cli/src/tls-hello"
import type { CatalogInput, RunResult } from "../types"
import { DAY_MS, PROFILE_ORDER, isOptedOut, newObservations, observationPath, probeHostname, type TlsObservation } from "../observations"
import { cadenceDue, evaluateTlsHistory } from "../tls-state"
import { PROBE_PORT } from "../probe-address"
import { isRecord } from "../../../../../scripts/schema"
import rules from "../evidence-rules.json"

const PROVIDER_GAP_MS = 60_000
const HELLO_GAP_MS = 2000
const ENDPOINT_GAP_MS = 1000
const METHOD = "observe:tls"

export interface ObserveConfig {
  targets: { host: string; provider: string; port?: number }[]
  opt_out: string[]
}

const MAX_TARGETS = 500
const PROVIDER = /^[a-z0-9][a-z0-9.-]{0,62}$/

/** Strictly parses the reviewed target list. Anything unexpected rejects the whole file. */
export function parseObserveConfig(text: string): ObserveConfig {
  const value: unknown = JSON.parse(text)
  if (!isRecord(value) || Object.keys(value).sort().join() !== "opt_out,targets" ||
    !Array.isArray(value.targets) || !Array.isArray(value.opt_out) ||
    value.targets.length > MAX_TARGETS || value.opt_out.length > MAX_TARGETS) throw new Error("Invalid reviewed TLS target list")
  const hosts = new Set<string>()
  const targets = value.targets.map((target: unknown) => {
    if (!isRecord(target) || Object.keys(target).some((key) => !["host", "provider", "port"].includes(key)) ||
      !probeHostname(target.host) || typeof target.provider !== "string" || !PROVIDER.test(target.provider) ||
      (target.port !== undefined && target.port !== PROBE_PORT) || hosts.has(target.host)) {
      throw new Error("Invalid reviewed TLS target")
    }
    hosts.add(target.host)
    return { host: target.host, provider: target.provider }
  })
  const opt_out = value.opt_out.map((domain: unknown) => {
    if (!probeHostname(domain)) throw new Error("Invalid TLS opt-out domain")
    return domain
  })
  return { targets, opt_out }
}
interface Target {
  host: string
  port: number
  provider: string
  entries: CatalogInput[]
  hour: number
}

function hourOffset(value: string) {
  let hash = 0
  for (const char of value) hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  return hash % 24
}

export function observeTargets(catalog: readonly CatalogInput[], config: ObserveConfig): Target[] {
  const targets = new Map<string, Target>()
  for (const { host, port = PROBE_PORT, provider } of config.targets) {
    if (!probeHostname(host) || port !== PROBE_PORT || !PROVIDER.test(provider)) {
      throw new Error("Invalid reviewed TLS target")
    }
    if (!isOptedOut(host, config.opt_out)) targets.set(host, { host, port, provider, entries: [], hour: 0 })
  }
  for (const item of catalog) {
    for (const endpoint of item.entry.check ?? []) {
      const host = endpoint.host.toLowerCase()
      if (endpoint.kind !== "tls" || endpoint.port !== PROBE_PORT || !probeHostname(host) || isOptedOut(host, config.opt_out)) continue
      const provider = host.split(".").slice(-2).join(".")
      const target = targets.get(host) ?? { host, port: endpoint.port, provider, entries: [], hour: 0 }
      if (target.port === endpoint.port && !target.entries.includes(item)) target.entries.push(item)
      targets.set(host, target)
    }
  }
  for (const [provider, group] of Map.groupBy(targets.values(), ({ provider }) => provider)) {
    if (group.length > 24) throw new Error(`More than 24 TLS targets for provider ${provider}`)
    const sorted = group.toSorted((a, b) => a.host.localeCompare(b.host))
    for (const [index, target] of sorted.entries()) {
      target.hour = (hourOffset(provider) + Math.floor(24 * index / sorted.length)) % 24
    }
  }
  return [...targets.values()]
}

export interface ObserveDeps {
  connect: TlsConnect
  now: () => number
  scheduledAt?: number
  wait: (ms: number) => Promise<void>
  claimHost: (host: string, date: string) => Promise<boolean>
  /** Narrows the slot further, for example to hosts the Worker owns and whose weekly check is due. */
  eligibleHost?: (host: string) => boolean
  /** Persists one host's three samples as soon as they are collected. */
  recordHost?: (rows: TlsObservation[]) => Promise<void>
  /** Maps a connection error message to a recorded failure code. */
  classifyFailure?: (detail: string) => TlsObservation["failure_code"] | "non-public" | undefined
}

export async function observeTls(input: { catalog: CatalogInput[]; config: ObserveConfig; previous: TlsObservation[];
  implementation: string; vantage: string; initial?: boolean }, deps: ObserveDeps): Promise<RunResult> {
  const result: RunResult = { changes: [], skipped: [], errors: [], cursor: null, sources_succeeded: 0 }
  const hour = new Date(deps.scheduledAt ?? deps.now()).getUTCHours()
  const targets = observeTargets(input.catalog, input.config).filter((target) =>
    (input.initial || target.hour === hour) && (deps.eligibleHost?.(target.host) ?? true))
  const history = Map.groupBy(input.previous, ({ host }) => host)
  const providerLast = new Map<string, number>()
  while (targets.length) {
    const ready = targets.findIndex(({ provider }) => !providerLast.has(provider) ||
      deps.now() - providerLast.get(provider)! >= PROVIDER_GAP_MS)
    if (ready < 0) {
      const earliest = Math.min(...targets.map(({ provider }) => providerLast.get(provider)!))
      await deps.wait(Math.max(0, earliest + PROVIDER_GAP_MS - deps.now()))
      continue
    }
    const [target] = targets.splice(ready, 1)
    if (!target) break
    const { host, port, entries } = target
    // A run that crosses midnight keeps its slot's date for the claim and every row.
    const date = new Date(deps.scheduledAt ?? deps.now()).toISOString().slice(0, 10)
    const previous = (history.get(host) ?? []).filter((row) => row.port === port)
    const state = evaluateTlsHistory(previous, date)
    if (!cadenceDue(state, date)) {
      result.skipped.push({ key: host, reason: "weekly TLS observation is not due" })
      continue
    }
    if (!await deps.claimHost(host, date)) {
      result.skipped.push({ key: host, reason: "host already claimed for this UTC day" })
      continue
    }
    const samples: TlsObservation[] = []
    for (const [index, profile] of PROFILE_ORDER.entries()) {
      if (index) await deps.wait(HELLO_GAP_MS)
      let flight = await exchangeHello(deps.connect, host, port, profile)
      if (!flight.sent && (flight.answer.kind === "refused" || flight.answer.kind === "timeout")) {
        await deps.wait(HELLO_GAP_MS)
        flight = await exchangeHello(deps.connect, host, port, profile)
      }
      const answer = flight.answer
      const selected = answer.kind === "hrr" || answer.kind === "server-hello"
      const code = !selected && !flight.sent && "detail" in answer ? deps.classifyFailure?.(answer.detail) : undefined
      const failure = code === "dns-failed" ? { failure_stage: "resolve" as const, failure_code: code }
        : code === "non-public" ? { failure_stage: "resolve" as const }
        : code === "worker-blocked" && answer.kind === "refused" ? { failure_stage: "connect" as const, failure_code: code }
        : { failure_stage: flight.sent ? "hello" as const : "connect" as const }
      const group = selected && answer.group !== null ? TLS_GROUPS[answer.group] : null
      const outcome = selected ? `${answer.kind}:${group ?? "no-group"}` :
        answer.kind === "alert" ? `alert:${answer.alert}` : answer.kind
      samples.push({ host, port, ip: flight.remoteAddress, sni: host, probe: profile,
        offered_groups: TLS_PROFILES[profile].map((group) => TLS_GROUPS[group]!), outcome,
        tls_version: selected ? answer.version : null, observed_at: new Date(deps.now()).toISOString(),
        implementation: input.implementation, vantage: input.vantage, entries: entries.map(({ key }) => key).sort(),
        run_date: date,
        ...(!selected && answer.kind !== "alert" ? failure : {}),
      })
      if (selected || answer.kind === "alert") result.sources_succeeded++
    }
    providerLast.set(target.provider, deps.now())
    await deps.recordHost?.(samples)
    const url = `https://${host}${port === 443 ? "" : `:${port}`}/`
    const path = observationPath(host)
    const newRows = newObservations(previous, samples)
    if (newRows.length) result.changes.push({
      op: "append-observations", key: `tls/${host}`, path, method: METHOD,
      evidence: newRows.map(({ observed_at }) => ({ url, retrieved_at: observed_at })), observations: newRows,
    })
    if (rules.handshake.may_flag) {
      const [pq, classical, mixed] = samples
      const supports = mixed?.outcome.match(/^(?:hrr|server-hello):(.+)$/)?.[1]
      const code = Object.keys(TLS_GROUPS).find((key) => TLS_GROUPS[Number(key)] === supports)
      const hybrid = code !== undefined && isHybridGroup(Number(code))
      const fallback = supports === "X25519" || supports === "P-256"
      const controlPassed = classical?.outcome.startsWith("hrr:") || classical?.outcome.startsWith("server-hello:X25519") ||
        classical?.outcome.startsWith("server-hello:P-256")
      const repeatedAlert = pq?.outcome === "alert:handshake_failure" && controlPassed && previous.some((row) =>
        row.vantage === input.vantage && row.probe === "pq-only" &&
        row.outcome === pq.outcome && Date.parse(pq.observed_at) - Date.parse(row.observed_at) >= DAY_MS &&
        previous.some((control) => control.vantage === row.vantage &&
          control.probe === "classical-only" && /^(?:hrr|server-hello):(X25519|P-256)$/.test(control.outcome) &&
          Math.abs(Date.parse(control.observed_at) - Date.parse(row.observed_at)) <= 15_000))
      for (const item of entries) {
        const status = item.entry.key_exchange.status
        const contradicts = (status === "pq-default" && (fallback || repeatedAlert)) ||
          (fallback && mixed?.tls_version === "1.3" && state?.preference === "hybrid-confirmed")
        const upgrade = status !== "pq-default" && status !== "not-applicable" && hybrid
        if ((!contradicts && !upgrade) || !mixed || !pq) continue
        const finding = fallback || hybrid ? mixed : pq
        const summary = fallback || hybrid
          ? `${host} selected ${supports} in the mixed early TLS probe. The probe ended before authentication.`
          : `${host} rejected the hybrid-only offer on two observation dates with classical controls.`
        result.changes.push({ op: "flag", key: item.key, path: item.path, method: METHOD, capability: "key_exchange",
          evidence: [{ url, retrieved_at: finding.observed_at }], flag: { kind: contradicts ? "handshake-contradicts" : "upgrade-candidate",
            severity: "review", signal: `tls-${host}-${port}`, observed: finding.outcome, entry_status: status, summary } })
      }
    }
    if (targets.length) await deps.wait(ENDPOINT_GAP_MS)
  }
  return result
}
