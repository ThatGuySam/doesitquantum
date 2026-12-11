import { createHash } from "node:crypto"
import { DEPENDENCY_INFERENCE_METHOD, DEPENDENCY_INFERENCE_SIGNAL, type FlagRecord } from "../../../scripts/flags"
import { inferDependencyDefaults } from "./core/commands/dependency-inference"
import { dependencyReceipts } from "./core/dependency-receipts"
import { observationPath, readObservations } from "./core/observations"
import { evaluateTlsHistory } from "./core/tls-state"
import { sameValue } from "./core/patch"
import { encodeChanges, type CatalogInput, type Change } from "./core/types"
import { vendorTlsEvidence } from "./core/vendor-tls-evidence"

export function isInferenceChange(change: Change) {
  return change.method === DEPENDENCY_INFERENCE_METHOD || (change.op === "flag" &&
    "flag" in change && change.flag.signal === DEPENDENCY_INFERENCE_SIGNAL)
}

export const MAX_INFERENCE_ENTRIES = 400

export function inferencePlan(catalog: CatalogInput[], date: string, flags: FlagRecord[],
  read: (path: string) => string | undefined) {
  const observations = dependencyReceipts.flatMap(({ key, capability, consumerVersion, operation }) => {
    const endpoint = operation.endpoint
    if (capability !== "key_exchange" || !endpoint || consumerVersion !== null) return []
    const rows = readObservations(read(observationPath(endpoint.host)) ?? "", endpoint.host)
      .filter(({ port, kind }) => port === endpoint.port && kind === "completed_authenticated")
    const series = evaluateTlsHistory(rows, date)
    return series?.preference === "hybrid-confirmed" || series?.preference === "classical-observed"
      ? [{ key, capability, version: consumerVersion, operation }] : []
  })
  const result = inferDependencyDefaults({ catalog, date, flags, receipts: dependencyReceipts, observations, vendorTlsEvidence,
    digest: (data) => createHash("sha256").update(data).digest("hex") })
  const countByEcosystem: Record<string, number> = {}
  for (const key of new Set(result.changes.filter(({ op }) => op === "set").map(({ key }) => key))) {
    const ecosystem = key.slice(0, key.indexOf("/"))
    countByEcosystem[ecosystem] = (countByEcosystem[ecosystem] ?? 0) + 1
  }
  return { ...result, entries_by_ecosystem: countByEcosystem }
}

export function requireInferenceBatch(catalog: CatalogInput[], date: string, flags: FlagRecord[],
  changes: Change[], read: (path: string) => string | undefined) {
  const expected = inferencePlan(catalog, date, flags, read)
  const entries = Object.values(expected.entries_by_ecosystem).reduce((sum, next) => sum + next, 0)
  if (entries > MAX_INFERENCE_ENTRIES) throw new Error(`Dependency inference would change ${entries} entries. Review the dry run.`)
  const ordered = (batch: Change[]) => encodeChanges(batch).trim().split("\n").filter(Boolean).map((row) => JSON.parse(row))
  if (!sameValue(ordered(changes), ordered(expected.changes))) {
    throw new Error("Stale or incomplete dependency inference batch. Generate a fresh plan.")
  }
}
