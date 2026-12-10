import { mkdirSync, writeFileSync, existsSync } from "node:fs"
import { join } from "node:path"
import { connectPublicTlsSocket } from "../../cli/src/probe-tls"
import { observeTargets, observeTls, type ObserveConfig } from "./core/commands/observe"
import { observationPath, readObservations } from "./core/observations"
import { readCatalog } from "./local"
import config from "../observe-targets.json"

export async function observeLocal(root: string, state: string, initial: boolean, implementation: string) {
  const catalog = readCatalog(root)
  const targets = observeTargets(catalog, config satisfies ObserveConfig)
  const previous = (await Promise.all(targets.map(async ({ host }) => {
    const file = Bun.file(join(root, observationPath(host)))
    return await file.exists() ? readObservations(await file.text(), host) : []
  }))).flat()
  mkdirSync(state, { recursive: true })
  return observeTls({ catalog, config, previous, initial, implementation, vantage: "tiki" }, {
    connect: connectPublicTlsSocket,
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
