import { assessCapability } from "../packages/cli/src/evidence"
import { groupStatus, type Scope } from "./assessment"
import { dependencyPhase, type DependencyAssessment, type DirectDependency } from "./product"
import { assessEntry, statusAtVersion } from "../packages/cli/src/verdict"
import type { Entry, Status } from "./schema"

const rank: Record<Status, number> = {
  "not-pq": 0, "needs-info": 1, unknown: 2, "pq-opt-in": 3, "pq-default": 4, "not-applicable": 5,
}

type WaitingOn = DependencyAssessment["waiting_on"][number]

function hasObservedBasis(edge: DirectDependency): boolean {
  return !edge.relationship && (edge.basis === undefined || edge.basis === "declared" || edge.basis === "bundled-observed")
}

function routeKeys(entry: Entry) {
  return [`${entry.ecosystem}/${entry.id}`, ...(entry.aliases ?? []),
    ...(entry.versions ?? []).flatMap(({ registry }) => registry ? [registry] : [])]
}

function dependencyRoutes(entries: Entry[]): Map<string, Entry> {
  return new Map(entries.flatMap((entry) => routeKeys(entry).map((key) => [key, entry])))
}

function registryCoordinates(entries: Entry[]): Map<string, Entry> {
  const byCoordinate = new Map<string, Entry>()
  for (const entry of entries) {
    if (entry.registry) byCoordinate.set(entry.registry, entry)
  }
  return byCoordinate
}

export function dependencyIndex(entries: Entry[], { unambiguous = false } = {}): Map<string, Entry> {
  if (!unambiguous) return new Map([...dependencyRoutes(entries), ...registryCoordinates(entries)])
  const owners = new Map<string, Set<Entry>>()
  for (const entry of entries) for (const key of [...routeKeys(entry), ...(entry.registry ? [entry.registry] : [])]) {
    const group = owners.get(key) ?? new Set()
    group.add(entry)
    owners.set(key, group)
  }
  const unique = new Map<string, Entry>()
  for (const [key, group] of owners) {
    const [entry] = group
    if (entry && group.size === 1) unique.set(key, entry)
  }
  return unique
}

export function dependencySummary(entry: Entry, byKey: ReadonlyMap<string, Entry>): {
  state: "found" | "none-found" | "not-checked"
  text: string
} {
  const dependencies = entry.dependencies?.filter(hasObservedBasis)
  if (!dependencies || (!dependencies.length && entry.dependencies?.length)) {
    return { state: "not-checked", text: "Dependencies have not been checked yet." }
  }
  let unresolvedHistory = false
  const names = new Map<string, number>()
  const labels = ["Quantum-vulnerable dependencies", "Possible quantum-vulnerable dependencies",
    "Quantum-vulnerable build dependencies", "Possible quantum-vulnerable build dependencies"]
  for (const edge of dependencies) {
    const target = byKey.get(edge.target)
    if (!target) continue
    const current = target.registry ?? `${target.ecosystem}/${target.id}`
    const history = target.versions?.filter(({ registry }) => registry === edge.target && registry !== current)
    let applicability = target.applicability
    if (history?.length) {
      // Summaries include build dependencies, but only the selected branch's evidence.
      const finding = registryFinding(edge, target, true)
      if (finding?.status === "needs-info" || finding?.status === "unknown") unresolvedHistory = true
      if (finding?.status !== "not-pq") continue
      applicability = history.find((note) => note.version === finding.version)?.applicability
    } else if (applicability?.value === "not-applicable" || assessEntry(target).overallStatus !== "not-pq") {
      continue
    }
    const build = dependencyPhase(edge) === "build" ||
      (applicability?.value === "applicable" && applicability.phase === "build")
    const category = (build ? 2 : 0) + (edge.usage === "possible" ? 1 : 0)
    names.set(target.name, Math.min(category, names.get(target.name) ?? category))
  }
  if (names.size) {
    const descriptions = labels.flatMap((label, index) => {
      const group = [...names.keys()].filter((name) => names.get(name) === index).toSorted()
      return group.length ? [`${label}: ${group.join(", ")}.`] : []
    })
    return { state: "found", text: descriptions.join(" ") }
  }
  if (unresolvedHistory) return { state: "not-checked", text: "A historical dependency release needs review." }
  return { state: "none-found", text: "No quantum-vulnerable dependencies have been found yet." }
}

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

function pinnedVersion(edge: DirectDependency) {
  if (!hasObservedBasis(edge) || edge.usage !== "runtime") return
  const match = /^(={1,2})?\s*v?(\d+(?:\.\d+){1,3}(?:-[\w.-]+)?(?:\+[\w.-]+)?)$/.exec(edge.constraint.trim())
  if (!match || (match[1] === "==" && !edge.target.startsWith("pypi/"))) return
  // Cargo treats a bare manifest version as a compatible range. A bundle observation names an installed release.
  if (edge.target.startsWith("crates/") && edge.basis !== "bundled-observed" && match[1] !== "=") return
  return match[2]
}

function registryFinding(edge: DirectDependency, target: Entry | undefined, buildOnly: boolean): WaitingOn | undefined {
  const version = pinnedVersion(edge)
  const current = target?.registry ?? (target && `${target.ecosystem}/${target.id}`)
  const historicCoordinate = target?.versions?.some((item) =>
    item.registry === edge.target && item.registry !== current)
  const releases = version ? target?.versions?.filter((item) =>
    item.version.replace(/^v/, "") === version &&
    (item.registry === edge.target || (!item.registry && !historicCoordinate && current === edge.target))) : undefined
  const archive = releases?.length === 1 ? releases[0] : undefined
  // A previous registry can designate a different major line. Its missing
  // release cannot inherit the current product's local-only classification.
  const primary = !historicCoordinate && !releases?.length
  if ((archive ? archive.applicability : primary ? target?.applicability : undefined)?.value === "not-applicable") return
  const installed = archive?.version ?? (historicCoordinate || releases?.length ? null : target?.latest_known_version)
  const bound = version && installed && version === installed.replace(/^v/, "") ? installed : null
  // A supplier's own build is separate from a consumer's runtime. Only apply
  // a release-specific phase to that release, including archived versions.
  const currentApplies = bound !== null || (!version && primary && !target?.versions?.length)
  const applicability = archive ? archive.applicability : currentApplies ? target?.applicability : undefined
  if (!buildOnly && applicability?.value === "applicable" && applicability.phase === "build") return
  let status: Status = "needs-info"
  if (bound && target) {
    const evidenceSubject = archive ? { ...target, key_exchange: archive.key_exchange, signatures: archive.signatures } : target
    const evidence = evidenceSubject.key_exchange.status === "not-applicable"
      ? evidenceSubject.signatures : evidenceSubject.key_exchange
    if (archive) {
      status = statusAtVersion(evidence, bound, ownStatus(evidenceSubject))
      // A dependency-only release has no independent verdict. Its current dependency graph may differ.
      if (status === "not-applicable") status = "needs-info"
    } else {
      // A stable threshold cannot establish the behavior of a prerelease. Match whole version tokens
      // so that e.g. a citation for v11.2.30 or v1.2.3-beta cannot certify a pin to v1.2.3.
      const threshold = (evidence.status === "pq-default" || evidence.status === "pq-opt-in") &&
        evidence.since_version && /^v?\d+(?:\.\d+)*$/.test(evidence.since_version) && !bound.includes("-")
      const token = new RegExp("(?:^|[^\\w.+])v?" + bound.replace(/^v/, "").replace(/[.+]/g, "\\$&") + "(?![\\w+-]|\\.\\w)")
      const versioned = threshold || evidence.sources.some(({ url, quote }) => token.test(url) || (quote && token.test(quote)))
      status = target.dependency_assessment?.status ??
        (versioned ? statusAtVersion(evidence, bound, ownStatus(target)) : "needs-info")
    }
  }
  return {
    target: target ? `${target.ecosystem}/${target.id}` : edge.target,
    constraint: edge.constraint, version: bound, status, source: edge.source,
    url: target ? catalogLink(target) : registryLink(edge.target, edge.source), phase: dependencyPhase(edge),
  }
}

function preferredBinding(next: WaitingOn, previous: WaitingOn) {
  // An optional declaration for the same pin cannot mask an observed runtime binding.
  if (next.version !== previous.version) return next.version !== null
  if (next.source !== previous.source) return next.source < previous.source
  return (next.phase ?? "") < (previous.phase ?? "")
}

function scopeBindings(scope: Scope, byKey: Map<string, Entry>) {
  const relevant = scope.requirements.filter((requirement) =>
    !("target" in requirement) || byKey.get(requirement.target)?.applicability?.value !== "not-applicable")
  // Match the scoped dependency cell. Alternatives satisfy one requirement within a capability.
  const groups = Map.groupBy(relevant, ({ capability, group }) => `${capability}/${group}`)
  return [...groups.values()].flatMap((group) => {
    const first = group[0]
    if (!first) return []
    const selected = group.filter(({ selection }) => selection === "selected")
    const status = groupStatus(group)
    if (status === "blocked") return selected.map((requirement) => ({ requirement, resolved: true }))
    if (status !== "unresolved" && scope.dependency_review[first.capability] !== "partial") {
      return selected.filter(({ evaluation }) => evaluation.status === status).map((requirement) => ({ requirement, resolved: true }))
    }
    // An eligible-only group still has no selected supplier. It cannot silently pass another group's result.
    const candidates = group.filter(({ selection }) => selection !== "eligible")
    return (candidates.length ? candidates : group).map((requirement) => ({ requirement, resolved: false }))
  })
}

export function applyDependencyAssessments(entries: Entry[]) {
  const byKey = dependencyIndex(entries, { unambiguous: true })
  // Assessments are derived. A refreshed entry may have gained direct evidence or changed applicability.
  for (const entry of entries) delete entry.dependency_assessment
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
      const findings = new Map<string, WaitingOn>()
      const buildOnly = entry.applicability?.value === "applicable" && entry.applicability.phase === "build"
      for (const edge of entry.dependencies ?? []) {
        if (edge.relationship) continue
        const phase = dependencyPhase(edge)
        if (buildOnly ? phase === "runtime" : phase === "build") continue
        const finding = registryFinding(edge, byKey.get(edge.target), buildOnly)
        if (!finding) continue
        const key = `${edge.target} ${edge.constraint}`
        const prior = findings.get(key)
        if (!prior || preferredBinding(finding, prior)) findings.set(key, finding)
      }
      const documented = new Map<string, WaitingOn>()
      const requirements = buildOnly ? [] : entry.scopes?.flatMap((scope) => scopeBindings(scope, byKey)) ?? []
      for (const { requirement, resolved } of requirements) {
        const evaluation = requirement.evaluation
        const target = "target" in requirement ? requirement.target : requirement.external.name
        const supplier = "target" in requirement ? byKey.get(target) : undefined
        const refs = [...requirement.source_refs, ...(evaluation.status === "unresolved" ? [] : evaluation.source_refs)]
        const source = "external" in requirement ? requirement.external.url :
          [...entry.key_exchange.sources, ...entry.signatures.sources, ...(entry.scope_sources ?? [])]
            .find(({ id }) => id && refs.includes(id))?.url
        if (!source) continue
        const evaluated = resolved && evaluation.status !== "unresolved"
        const status: Status = !evaluated ? "needs-info" :
          evaluation.status === "met" ? "pq-default" : evaluation.status === "setup" ? "pq-opt-in" : "not-pq"
        const key = `${target} ${requirement.version_constraint}`
        const existing = documented.get(key)
        if (existing && rank[existing.status] <= rank[status]) continue
        documented.set(key, {
          target, constraint: requirement.version_constraint, source, status,
          version: evaluated ? evaluation.bound_version : null,
          url: supplier ? catalogLink(supplier) : source,
        })
      }
      for (const [key, finding] of documented) findings.set(key, finding)
      const dependencies = [...findings.values()].toSorted((a, b) =>
        rank[a.status] - rank[b.status] || a.target.localeCompare(b.target))
      const status = dependencies[0]?.status ?? "needs-info"
      changed ||= entry.dependency_assessment?.status !== status
      const phaseLabel = buildOnly ? "build-time" : "runtime"
      entry.dependency_assessment = {
        status,
        note: status === "needs-info" || status === "unknown"
          ? `The ${phaseLabel} dependency or the status of its selected version needs review.`
          : `The result follows the weakest applicable ${phaseLabel} dependency.`,
        waiting_on: dependencies.filter((dependency) => dependency.status !== "pq-default"),
      }
    }
    if (!changed) break
  }
}
