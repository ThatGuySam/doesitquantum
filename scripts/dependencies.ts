import { assessCapability } from "../packages/cli/src/evidence"
import type { DependencyAssessment, DirectDependency } from "./product"
import { statusAtVersion } from "../packages/cli/src/verdict"
import type { Entry, Status } from "./schema"

const rank: Record<Status, number> = {
  "not-pq": 0, "needs-info": 1, unknown: 2, "pq-opt-in": 3, "pq-default": 4, "not-applicable": 5,
}

type WaitingOn = DependencyAssessment["waiting_on"][number]

function ownStatus(entry: Entry): Status {
  const exchange = assessCapability(entry, entry.key_exchange).status
  return exchange === "not-applicable" ? assessCapability(entry, entry.signatures).status : exchange
}

function catalogLink(entry: Entry): string {
  return `https://doesitquantum.com/${entry.ecosystem}/${entry.id.split("/").map(encodeURIComponent).join("/")}/`
}

function registryLink(target: string, fallback: string): string {
  const [ecosystem = "", ...path] = target.split("/")
  const encoded = path.map(encodeURIComponent).join("/")
  const roots: Record<string, string> = {
    npm: "https://www.npmjs.com/package/", pypi: "https://pypi.org/project/",
    crates: "https://crates.io/crates/", rubygems: "https://rubygems.org/gems/", go: "https://pkg.go.dev/",
  }
  const root = roots[ecosystem]
  return root ? root + encoded : fallback
}

function registryFinding(edge: DirectDependency, target: Entry | undefined): WaitingOn {
  const requested = /^(?:=\s*)?(v?\d+(?:\.\d+){1,3}(?:[-+][\w.-]+)?)$/.exec(edge.constraint)?.[1]
  const version = requested?.replace(/^v/, "")
  const archive = version ? target?.versions?.find((item) =>
    item.registry === edge.target && item.version.replace(/^v/, "") === version) : undefined
  const historicCoordinate = target?.versions?.some((item) =>
    item.registry === edge.target && item.registry !== target?.registry)
  const installed = archive?.version ?? (historicCoordinate ? null : target?.latest_known_version)
  const bound = edge.usage === "runtime" && version &&
    installed && version === installed.replace(/^v/, "") ? installed : null
  let status: Status = "needs-info"
  if (bound && target) {
    const evidenceSubject = archive ? { ...target, key_exchange: archive.key_exchange, signatures: archive.signatures } : target
    const evidence = evidenceSubject.key_exchange.status === "not-applicable"
      ? evidenceSubject.signatures : evidenceSubject.key_exchange
    if (archive) {
      status = statusAtVersion(evidence, bound, ownStatus(evidenceSubject))
    } else {
      const versioned = Boolean(evidence.since_version && /^v?\d+(?:\.\d+)*$/.test(evidence.since_version)) ||
        evidence.sources.some(({ url, quote }) => url.includes(bound) || quote?.includes(bound))
      status = target.dependency_assessment?.status ??
        (versioned ? statusAtVersion(evidence, bound, ownStatus(target)) : "needs-info")
    }
  }
  return {
    target: target ? `${target.ecosystem}/${target.id}` : edge.target,
    constraint: edge.constraint, version: bound, status, source: edge.source,
    url: target ? catalogLink(target) : registryLink(edge.target, edge.source),
  }
}

export function applyDependencyAssessments(entries: Entry[]) {
  const byKey = new Map<string, Entry>(entries.flatMap((entry) =>
    [`${entry.ecosystem}/${entry.id}`, ...(entry.aliases ?? []), ...(entry.versions ?? []).flatMap(({ registry }) =>
      registry ? [registry] : [])].map((key) => [key, entry] as const)))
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
      const requirements = entry.scopes?.flatMap(({ requirements }) => requirements) ?? []
      const findings = new Map<string, WaitingOn>()
      for (const edge of entry.dependencies ?? []) {
        const target = byCoordinate.get(edge.target) ?? byKey.get(edge.target)
        if (target?.applicability?.value === "not-applicable" && !target.versions?.some((item) =>
          item.registry === edge.target && item.applicability?.value === "applicable")) continue
        findings.set(`${edge.target} ${edge.constraint}`, registryFinding(edge, target))
      }
      const documented = new Map<string, WaitingOn>()
      for (const requirement of requirements) {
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
        const key = `${target} ${requirement.version_constraint}`
        const existing = documented.get(key)
        if (existing && rank[existing.status] <= rank[status]) continue
        const supplier = byKey.get(target)
        documented.set(key, {
          target, constraint: requirement.version_constraint, source, status,
          version: evaluation.status === "unresolved" ? null : evaluation.bound_version,
          url: supplier ? catalogLink(supplier) : source,
        })
      }
      for (const [key, finding] of documented) findings.set(key, finding)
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
