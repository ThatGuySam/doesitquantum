import { assessEntry } from "../packages/cli/src/verdict"
import { compareVersions } from "../packages/cli/src/version"
import { dependencySummary } from "./dependencies"
import { entryKey } from "./entry-text"
import { activeFlagForEntry, DEPENDENCY_INFERENCE_SIGNAL, reviewInference, type OpenFlagIndex } from "./flags"
import { dependencyPhase, type DirectDependency } from "./product"
import type { Entry } from "./schema"

export type AsOf =
  | { version: string; basis: "earliest-green" | "latest-known" }
  | { version: null; basis: "unknown" }

function releaseVersion(value: string | null): value is string {
  return value !== null &&
    /^(?:v|iOS )?\d+(?:\.\d+)*(?:[-+][A-Za-z][\w.-]*)?(?: \(.*\)| series)?$/.test(value)
}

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
      if (!releaseVersion(version)) return { version: null, basis: "unknown" }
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

function exportDependency(edge: DirectDependency): DirectDependency {
  const phase = dependencyPhase(edge)
  return phase ? { ...edge, phase } : edge
}

export function publicEntry(raw: Entry, byKey: ReadonlyMap<string, Entry>, flags?: OpenFlagIndex) {
  const openFlags = (flags?.get(entryKey(raw)) ?? []).filter((flag) => activeFlagForEntry(flag, raw))
  const entry = flags ? reviewInference(raw, openFlags) : raw
  return {
    ...entry,
    ...(entry.dependencies ? { dependencies: entry.dependencies.map(exportDependency) } : {}),
    ...(entry.versions ? { versions: entry.versions.map((version) => ({
      ...version, ...(version.dependencies ? { dependencies: version.dependencies.map(exportDependency) } : {}),
    })) } : {}),
    as_of: as_of(entry),
    overall_status: assessEntry(entry).overallStatus,
    dependency_summary: dependencySummary(entry, byKey),
    open_flags: openFlags.map(({ id, kind, severity, opened, summary, signal, capability }) =>
      ({ id, kind, severity, opened, summary, ...(signal === DEPENDENCY_INFERENCE_SIGNAL ? { signal, capability } : {}) })),
  }
}
