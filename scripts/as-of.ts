import { assessEntry } from "../packages/cli/src/verdict"
import { compareVersions } from "../packages/cli/src/version"
import type { Entry } from "./schema"

export type AsOf =
  | { version: string; basis: "earliest-green" | "latest-known" }
  | { version: null; basis: "unknown" }

export function as_of(entry: Entry): AsOf {
  const result = assessEntry(entry)
  if (result.status === "yes" || result.fullyPostQuantum) {
    const greenVersions = ([entry.key_exchange, entry.signatures] as const)
      .filter((_, index) => {
        const status = index === 0 ? result.keyExchange.status : result.signatures.status
        return status === "pq-default" && (result.fullyPostQuantum || index === 0)
      })
      .map(({ since_version }) => since_version)
    let earliest: string | null = null
    for (const version of greenVersions) {
      if (!version || !/\d/.test(version)) return { version: null, basis: "unknown" }
      if (earliest === null || earliest === version) {
        earliest = version
        continue
      }
      const order = compareVersions(earliest, version)
      if (order === null) return { version: null, basis: "unknown" }
      if (order < 0) earliest = version
    }
    return earliest ? { version: earliest, basis: "earliest-green" } : { version: null, basis: "unknown" }
  }
  return entry.latest_known_version
    ? { version: entry.latest_known_version, basis: "latest-known" }
    : { version: null, basis: "unknown" }
}

export function publicEntry(entry: Entry) {
  return { ...entry, as_of: as_of(entry), overall_status: assessEntry(entry).overallStatus }
}
