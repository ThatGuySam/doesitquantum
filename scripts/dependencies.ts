import { assessCapability } from "../packages/cli/src/evidence"
import type { DependencyAssessment, DirectDependency } from "./product"
import type { Entry, Status } from "./schema"

const rank: Record<Status, number> = {
  "not-pq": 0, "needs-info": 1, unknown: 2, "pq-opt-in": 3, "pq-default": 4, "not-applicable": 5,
}

type WaitingOn = DependencyAssessment["waiting_on"][number]

function ownStatus(entry: Entry): Status {
  const exchange = assessCapability(entry, entry.key_exchange).status
  return exchange === "not-applicable" ? assessCapability(entry, entry.signatures).status : exchange
}

function registryFinding(edge: DirectDependency, target: Entry | undefined): WaitingOn {
  const requested = /^(?:=\s*)?(v?\d+(?:\.\d+){1,3}(?:-[\w.-]+)?)$/.exec(edge.constraint)?.[1]
  const installed = target?.latest_known_version
  const bound = edge.usage === "runtime" && requested &&
    installed && requested.replace(/^v/, "") === installed.replace(/^v/, "") ? installed : null
  const status = bound && target
    ? target.dependency_assessment?.status ?? ownStatus(target)
    : "needs-info"
  return { target: edge.target, constraint: edge.constraint, version: bound, status, source: edge.source }
}

export function applyDependencyAssessments(entries: Entry[]) {
  const byKey = new Map(entries.map((entry) => [`${entry.ecosystem}/${entry.id}`, entry]))
  const byCoordinate = new Map(entries.flatMap((entry) => entry.registry ? [[entry.registry, entry]] : []))
  const inherited = entries.filter((entry) =>
    entry.applicability?.value === "applicable" && entry.applicability.reason_code !== "direct" &&
    entry.key_exchange.status === "not-applicable" && entry.signatures.status === "not-applicable")
  for (const entry of inherited) {
    entry.dependency_assessment = { status: "needs-info", note: entry.applicability?.reason ?? "", waiting_on: [] }
  }
  // Only exact runtime bindings and reviewed scope selections can change a verdict.
  // A cycle with no independently established status remains unresolved.
  for (let pass = 0; pass <= inherited.length; pass++) {
    let changed = false
    for (const entry of inherited) {
      const scope = entry.scopes?.find(({ id }) => id === entry.headline_scope)
      const findings = new Map<string, WaitingOn>()
      for (const edge of entry.dependencies ?? []) {
        const target = byCoordinate.get(edge.target) ?? byKey.get(edge.target)
        if (target?.applicability?.value === "not-applicable") continue
        findings.set(`${edge.target} ${edge.constraint}`, registryFinding(edge, target))
      }
      for (const requirement of scope?.requirements ?? []) {
        if (requirement.selection === "eligible") continue
        const evaluation = requirement.evaluation
        const target = "target" in requirement ? requirement.target : requirement.external.name
        const refs = [...requirement.source_refs, ...(evaluation.status === "unresolved" ? [] : evaluation.source_refs)]
        const source = "external" in requirement ? requirement.external.url :
          [...entry.key_exchange.sources, ...entry.signatures.sources, ...(entry.scope_sources ?? [])]
            .find(({ id }) => id && refs.includes(id))?.url
        if (!source) continue
        const greenEvidence = requirement.selection === "selected" && evaluation.status !== "unresolved"
        const status: Status = !greenEvidence ? "needs-info" :
          evaluation.status === "met" ? "pq-default" : evaluation.status === "setup" ? "pq-opt-in" : "not-pq"
        findings.set(`${target} ${requirement.version_constraint}`, {
          target, constraint: requirement.version_constraint, source, status,
          version: evaluation.status === "unresolved" ? null : evaluation.bound_version,
        })
      }
      const dependencies = [...findings.values()].toSorted((a, b) =>
        rank[a.status] - rank[b.status] || a.target.localeCompare(b.target))
      const status = dependencies[0]?.status ?? "needs-info"
      changed ||= entry.dependency_assessment?.status !== status
      entry.dependency_assessment = {
        status,
        note: status === "needs-info" || status === "unknown"
          ? "The runtime dependency or the status of its selected version needs review."
          : "The result follows the weakest applicable runtime dependency.",
        waiting_on: dependencies.filter((dependency) => dependency.status !== "pq-default"),
      }
    }
    if (!changed) break
  }
}
