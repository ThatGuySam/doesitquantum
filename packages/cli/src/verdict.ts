import { worstPlatformStatus } from "../../../scripts/platforms"
import { STATUS_LABELS } from "../../../scripts/schema"
import { assessCapability } from "./evidence"
import type { Capability, Entry, Status } from "./types"
import { compareVersions } from "./version"

export type Verdict = "yes" | "setup" | "no" | "needs-info" | "not-applicable" | "unknown"

export const VERDICT_LABEL: Record<Verdict, string> = {
  yes: "Yes",
  setup: "Needs setup",
  no: "Not yet",
  "needs-info": "Needs more info",
  "not-applicable": "Not applicable",
  unknown: "Unknown",
}

export const FULLY_LABEL = "Fully post-quantum"
export const STATUS_LABEL: Record<Status, string> = STATUS_LABELS

const KEY_EXCHANGE_VERDICT: Record<Status, Verdict> = {
  "pq-default": "yes",
  "pq-opt-in": "setup",
  "not-pq": "no",
  "needs-info": "needs-info",
  "not-applicable": "not-applicable",
  unknown: "unknown",
}

/** The green rule, effective 2026-12-03. Authentication has its own finding. */
export function assessEntry(entry: Entry, vendor?: string) {
  const keyExchange = assessCapability(entry, entry.key_exchange, vendor)
  const signatures = assessCapability(entry, entry.signatures, vendor)
  const statuses = [keyExchange.status, signatures.status]
  const fullyPostQuantum =
    !entry.dependency_assessment && statuses.includes("pq-default") &&
    statuses.every((status) => status === "pq-default" || status === "not-applicable")
  const platformStatus = worstPlatformStatus([entry.key_exchange, entry.signatures].flatMap(({ status, platform_evidence }) =>
    platform_evidence?.some(({ platform }) => !platform.startsWith("variant:")) ? [status] : []))
  const overallStatus = platformStatus ?? entry.dependency_assessment?.status ??
    (keyExchange.status === "not-applicable" ? signatures.status : keyExchange.status)
  return {
    overallStatus,
    status: KEY_EXCHANGE_VERDICT[entry.schema_version === 3 ? overallStatus : keyExchange.status],
    fullyPostQuantum,
    keyExchange,
    signatures,
  }
}

export function verdict(entry: Entry): Verdict {
  return assessEntry(entry).status
}

export function statusAtVersion(
  capability: Capability,
  version: string | null,
  status = capability.status,
): Status {
  if (status !== "pq-default" && status !== "pq-opt-in") return status
  if (version === null || capability.since_version === null) return status
  const order = compareVersions(version, capability.since_version)
  // An earlier version might already ship an opt-in or a different algorithm.
  return order !== null && order < 0 ? "needs-info" : status
}
