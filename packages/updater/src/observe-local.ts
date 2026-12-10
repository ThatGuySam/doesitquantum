import { lookup } from "node:dns/promises"
import { mkdirSync, writeFileSync, existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { connectTlsSocket } from "../../cli/src/probe-tls"
import type { TlsConnect } from "../../cli/src/tls-hello"
import { importObservations, observeTargets, observeTls, parseObserveConfig, parseTlsState, TLS_STATE_PATH } from "./core"
import { isPublicProbeAddress, vetProbeTarget } from "./core/probe-address"
import { emptyTlsState } from "./core/tls-state"
import { observationPath, probeHostname, readObservations, type TlsObservation } from "./core/observations"
import { readCatalog } from "./local"

const readConfig = (root: string) => parseObserveConfig(readFileSync(join(root, "packages/updater/observe-targets.json"), "utf8"))

/** Native connector: every resolved address must be public, and only reviewed hosts on port 443 are dialed. */
export function vettedNativeConnect(reviewed: ReadonlySet<string>): TlsConnect {
  return async (host, port, signal) => {
    vetProbeTarget(host, port, reviewed)
    const addresses = await lookup(host, { all: true })
    signal.throwIfAborted()
    if (!addresses.length || !addresses.every(({ address }) => isPublicProbeAddress(address))) {
      throw new Error("TLS observation needs a public address")
    }
    return connectTlsSocket(addresses[0]!.address, port, signal)
  }
}

export async function observeLocal(root: string, state: string, initial: boolean, implementation: string) {
  const catalog = readCatalog(root)
  const config = readConfig(root)
  const targets = observeTargets(catalog, config)
  const previous = (await Promise.all(targets.map(async ({ host }) => {
    const file = Bun.file(join(root, observationPath(host)))
    return await file.exists() ? readObservations(await file.text(), host) : []
  }))).flat()
  mkdirSync(state, { recursive: true })
  return observeTls({ catalog, config, previous, initial, implementation, vantage: "tiki" }, {
    connect: vettedNativeConnect(new Set(targets.map(({ host }) => host))),
    now: Date.now,
    wait: (ms) => Bun.sleep(ms),
    claimHost: async (host, date) => {
      const directory = join(state, date)
      mkdirSync(directory, { recursive: true })
      const claim = join(directory, host)
      try {
        writeFileSync(claim, new Date().toISOString() + "\n", { flag: "wx" })
        return true
      } catch (error) {
        if (existsSync(claim)) return false
        throw error
      }
    },
  })
}

export function readObservationHistory(root: string) {
  const dir = join(root, "observations", "tls")
  const history = new Map<string, TlsObservation[]>()
  if (!existsSync(dir)) return history
  for (const file of readdirSync(dir, { withFileTypes: true })) {
    const host = file.name.slice(0, -".jsonl".length)
    if (!file.isFile() || !file.name.endsWith(".jsonl") || !probeHostname(host)) continue
    history.set(host, readObservations(readFileSync(join(dir, file.name), "utf8"), host))
  }
  return history
}

export async function importLocal(root: string, source: string, date: string) {
  const statePath = join(root, TLS_STATE_PATH)
  const state = existsSync(statePath) ? parseTlsState(readFileSync(statePath, "utf8")) : emptyTlsState()
  const { state: _next, ...result } = await importObservations({ catalog: readCatalog(root), config: readConfig(root), state,
    history: readObservationHistory(root), source, date }, { fetch, now: Date.now })
  return result
}
