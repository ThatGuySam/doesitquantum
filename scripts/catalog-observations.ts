import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import targets from "../packages/updater/observe-targets.json"
import {
  isOptedOut, probeHostname, readObservations,
} from "../packages/updater/src/core/observations"
import { evaluateTlsHistory, type EndpointObservation } from "../packages/updater/src/core/tls-state"
import type { Entry } from "./schema"

export type EndpointObservationIndex = ReadonlyMap<string, EndpointObservation>

export function readEndpointObservations(root: string, today: string): EndpointObservationIndex {
  const dir = join(root, "observations", "tls")
  const index = new Map<string, EndpointObservation>()
  if (!existsSync(dir)) return index
  for (const file of readdirSync(dir, { withFileTypes: true })) {
    if (!file.isFile() || !file.name.endsWith(".jsonl")) continue
    const host = file.name.slice(0, -".jsonl".length)
    if (!probeHostname(host) || isOptedOut(host, targets.opt_out)) continue
    const rows = readObservations(readFileSync(join(dir, file.name), "utf8"), host).filter(({ port }) => port === 443)
    const state = evaluateTlsHistory(rows, today)
    if (state) index.set(host, state)
  }
  return index
}

export function entryEndpointObservations(entry: Entry, index: EndpointObservationIndex) {
  const hosts = new Map<string, Set<string>>()
  const include = (value: string, scope?: string) => {
    const host = value.toLowerCase().replace(/:443$/, "")
    if (!probeHostname(host) || !index.has(host)) return
    const scopes = hosts.get(host) ?? new Set<string>()
    if (scope) scopes.add(scope)
    hosts.set(host, scopes)
  }
  include(entry.id)
  include(entry.name)
  for (const endpoint of entry.check ?? []) {
    if (endpoint.kind === "tls" && endpoint.port === 443) include(endpoint.host)
  }
  for (const scope of entry.scopes ?? []) {
    for (const claim of scope.claims) {
      if (claim.capability === "key_exchange" && "endpoint" in claim && claim.endpoint) include(claim.endpoint, scope.id)
    }
  }
  return [...hosts].sort(([a], [b]) => a.localeCompare(b)).map(([host, scopes]) => ({
    host, port: 443, ...index.get(host)!, scopes: [...scopes].sort(),
    source: `https://github.com/ThatGuySam/doesitquantum/blob/main/observations/tls/${host}.jsonl`,
  }))
}
