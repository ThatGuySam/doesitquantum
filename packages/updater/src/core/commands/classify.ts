import { machineDevToolClassification, reclassifyDevTool } from "../classify"
import { entryIdentities } from "../map"
import type { FlagChange, RevokeChange, RunInput, RunResult } from "../types"

export function reviewDevTools({ catalog, date }: RunInput): RunResult {
  const applicable = new Set(catalog.flatMap(({ entry }) =>
    entry.applicability?.value === "not-applicable" ? [] : entryIdentities(entry)))
  const changes: (FlagChange | RevokeChange)[] = []
  const skipped: RunResult["skipped"] = []
  for (const { key, path, entry } of catalog) {
    if (!reclassifyDevTool(entry, applicable)) continue
    const url = entry.description_source ?? entry.latest_known_version_source ?? entry.docs_url
    if (!url) {
      skipped.push({ key, reason: "No catalog evidence URL for the existing classification" })
      continue
    }
    const change = {
      key, path, capability: "key_exchange", method: "classifier:dev-tool-network",
      evidence: [{ url, retrieved_at: `${date}T00:00:00Z` }],
      flag: {
        kind: "classification-changed", severity: "review", signal: "dev-tool-network",
        observed: "developer tool requires network review", entry_status: "not-applicable",
        summary: "This developer tool requires a review of its network use under the current classification rules.",
      },
    } as const
    const base = { ...change, evidence: [...change.evidence] }
    changes.push(machineDevToolClassification(entry) ? { ...base, op: "revoke", rule: "dev-tool-network" } : { ...base, op: "flag" })
  }
  return { changes, skipped, errors: [], cursor: null, sources_succeeded: 0 }
}
