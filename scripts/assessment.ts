import { checkSourcePlatforms } from "./platforms"
import { isCatalogId } from "./identity"
import { calendarDate, httpsUrl, isRecord, isStatus, nonEmpty, type Entry, type Source, type Status } from "./schema"

const FEATURES = ["key_exchange", "signatures"] as const
type Feature = (typeof FEATURES)[number]
const ROLES = ["client", "server", "peer", "local"] as const
type Role = (typeof ROLES)[number]
type RoleStatus = "complete" | "partial" | "unreviewed"
type EvidenceBasis = "primary" | "observed" | "secondary" | "unverified"

export const CELL_ROLES = ["client", "server", "dependencies"] as const
type CellRole = (typeof CELL_ROLES)[number]
const CELL_LABELS = {
  "pq-default": "Yes",
  "pq-opt-in": "Setup",
  "not-pq": "Not yet",
  "needs-info": "Needs info",
  "not-applicable": "N/A",
  unknown: "Unknown",
} satisfies Record<Status, string>

type Claim = {
  role: Role
  capability: Feature
  source_refs?: string[]
} & (
  | { from_capability: Feature; note?: string }
  | { status: "unknown"; note?: string }
  | {
    status: Exclude<Status, "unknown">
    note: string
    basis: EvidenceBasis
    algorithm: string | null
    since_version: string | null
    effective?: string
    endpoint?: string
  }
)

type Review =
  | "unreviewed"
  | "partial"
  | { status: "complete" | "none"; note: string; source_refs: string[] }

type Requirement = {
  id: string
  role: Role
  capability: Feature
  group: string
  version_constraint: string
  applies_when: string
  feature: string
  source_refs: string[]
  selection: "selected" | "eligible" | "unresolved"
  evaluation:
    | { status: "unresolved"; note: string }
    | {
      status: "met" | "setup" | "blocked"
      bound_version: string
      note: string
      source_refs: string[]
    }
} & ({ target: string } | { external: { name: string; url: string } })

export interface Scope {
  id: string
  label: string
  operation: string
  plane: "data" | "control" | "at-rest" | "update" | "other"
  roles: Role[]
  role_coverage: RoleStatus
  role_source_refs?: string[]
  applies_when: string
  claims: Claim[]
  dependency_review: Record<Feature, Review>
  requirements: Requirement[]
}

const ID = /^[a-z0-9][a-z0-9-]*$/
const isId = (value: unknown): value is string => typeof value === "string" && ID.test(value)
const isFeature = (value: unknown): value is Feature => FEATURES.some((feature) => feature === value)
const isRole = (value: unknown): value is Role => ROLES.some((role) => role === value)

export function assessmentSources(entry: Pick<Entry, "key_exchange" | "signatures" | "scope_sources">): Map<string, Source> {
  return new Map(
    [...entry.key_exchange.sources, ...entry.signatures.sources, ...(entry.scope_sources ?? [])]
      .flatMap((source) => source.id ? [[source.id, source]] : []),
  )
}

function qualified(ref: string): [string | undefined, string] {
  const hash = ref.indexOf("#")
  return hash < 0 ? [undefined, ref] : [ref.slice(0, hash), ref.slice(hash + 1)]
}

function catalogKey(value: unknown): boolean {
  if (typeof value !== "string") return false
  const slash = value.indexOf("/")
  const ecosystem = value.slice(0, slash)
  return slash > 0 && isId(ecosystem) && isCatalogId(value.slice(slash + 1), ecosystem)
}

function evidence(refs: unknown, sources: Set<string>, qualifiedAllowed = false): refs is string[] {
  return Array.isArray(refs) && refs.every((ref) => {
    if (typeof ref !== "string") return false
    const [key, id] = qualified(ref)
    return isId(id) && (key === undefined ? sources.has(id) : qualifiedAllowed && catalogKey(key))
  }) && new Set(refs).size === refs.length
}

function checkSources(entry: Record<string, unknown>, problems: string[]): Set<string> {
  const sources = new Set<string>()
  const capabilitySources = FEATURES.flatMap((feature) => {
    const capability = entry[feature]
    return isRecord(capability) && Array.isArray(capability.sources) ? capability.sources : []
  })
  const scoped = entry.scope_sources
  if (scoped !== undefined && !Array.isArray(scoped)) problems.push("scope_sources: expected an array")
  for (const source of [...capabilitySources, ...(Array.isArray(scoped) ? scoped : [])]) {
    if (isRecord(source) && source.id === undefined && capabilitySources.includes(source)) continue
    if (!isRecord(source) || !isId(source.id) || sources.has(source.id)) {
      problems.push("scope sources: expected unique, stable source IDs")
      continue
    }
    if (!httpsUrl(source.url) || !nonEmpty(source.title) || !nonEmpty(source.quote) ||
      !calendarDate(source.accessed) || (source.published !== null &&
        (!calendarDate(source.published) || source.published > source.accessed))) {
      problems.push(`scope source ${source.id}: expected a quoted HTTPS source and valid dates`)
      continue
    }
    checkSourcePlatforms(source, `scope source ${source.id}`, problems)
    sources.add(source.id)
  }
  return sources
}

function checkClaim(
  claim: unknown,
  roles: unknown[],
  sources: Set<string>,
  entry: Record<string, unknown>,
  at: string,
  problems: string[],
): string | undefined {
  if (!isRecord(claim) || !isFeature(claim.capability) || !roles.includes(claim.role)) {
    problems.push(`${at}: expected a declared role and capability`)
    return undefined
  }
  const refs = claim.source_refs ?? []
  if (!evidence(refs, sources)) problems.push(`${at}: invalid source_refs`)
  const hasEvidence = Array.isArray(refs) && refs.length > 0
  if (claim.from_capability !== undefined) {
    const capability = entry[claim.capability]
    const inherited = isRecord(capability) ? capability : {}
    const inheritedSources = Array.isArray(inherited.sources) ? inherited.sources : []
    if (claim.from_capability !== claim.capability || claim.status !== undefined ||
      !hasEvidence || !Array.isArray(refs) || !refs.every((id) =>
        inheritedSources.some((source) => isRecord(source) && source.id === id)) ||
      (inherited.status !== "unknown" && inherited.status !== "not-applicable" && entry.confidence !== "primary")) {
      problems.push(`${at}: inherit a matching capability and cite its scoped primary evidence`)
    }
    if (inherited.status === "not-applicable" && !nonEmpty(claim.note ?? inherited.note)) {
      problems.push(`${at}: explain why the capability is not applicable`)
    }
  } else if (!isStatus(claim.status)) {
    problems.push(`${at}: invalid claim status`)
  } else if (claim.status !== "unknown") {
    if (!hasEvidence || !nonEmpty(claim.note) ||
      !["primary", "observed", "secondary", "unverified"].some((value) => value === claim.basis) ||
      (claim.algorithm !== null && !nonEmpty(claim.algorithm)) ||
      (claim.since_version !== null && !nonEmpty(claim.since_version)) ||
      (claim.effective !== undefined && !calendarDate(claim.effective))) {
      problems.push(`${at}: expected a note, evidence, basis and version and algorithm fields`)
    }
    if (claim.basis === "observed" && (!nonEmpty(claim.endpoint) || !calendarDate(claim.effective))) {
      problems.push(`${at}: bind an observation to the measured endpoint and date`)
    }
    if (["pq-default", "pq-opt-in", "not-pq", "not-applicable"].some((value) => value === claim.status) &&
      claim.basis !== "primary" && claim.basis !== "observed") {
      problems.push(`${at}: a definite claim requires primary evidence or a scoped observation`)
    }
  }
  if (claim.note !== undefined && !nonEmpty(claim.note)) problems.push(`${at}.note: expected a reason`)
  return `${claim.role}/${claim.capability}`
}

function checkRequirement(
  requirement: unknown, roles: unknown[], sources: Set<string>, at: string, problems: string[],
): string | undefined {
  if (!isRecord(requirement) || !isId(requirement.id) || !isId(requirement.group) ||
    !roles.includes(requirement.role) || !isFeature(requirement.capability) ||
    !nonEmpty(requirement.version_constraint) || !nonEmpty(requirement.applies_when) ||
    !nonEmpty(requirement.feature) || !evidence(requirement.source_refs, sources) ||
    !requirement.source_refs.length ||
    !["selected", "eligible", "unresolved"].some((value) => value === requirement.selection)) {
    problems.push(`${at}: expected a named, scoped, sourced requirement`)
    return undefined
  }
  const { target, external, evaluation } = requirement
  if (target === undefined
    ? !isRecord(external) || !nonEmpty(external.name) || !httpsUrl(external.url)
    : external !== undefined || !catalogKey(target)) {
    problems.push(`${at}: expected a catalog target key or an external supplier with an HTTPS URL`)
  }
  if (!isRecord(evaluation) || !nonEmpty(evaluation.note) ||
    !["met", "setup", "blocked", "unresolved"].some((value) => value === evaluation.status)) {
    problems.push(`${at}: expected a requirement evaluation and reason`)
  } else if (evaluation.status !== "unresolved") {
    if (!nonEmpty(evaluation.bound_version) || !evidence(evaluation.source_refs, sources, true) ||
      !evaluation.source_refs.length) {
      problems.push(`${at}: evaluated requirements need a bound version and quoted evidence`)
    } else if (evaluation.source_refs.some((ref) => {
      const [key] = qualified(ref)
      return key !== undefined && key !== target
    })) {
      problems.push(`${at}: evaluation evidence must come from the consumer or supplier`)
    }
  }
  return requirement.id
}

export function checkScopes(entry: Record<string, unknown>, problems: string[]): void {
  const sources = checkSources(entry, problems)
  if (entry.scopes === undefined && entry.headline_scope === undefined && entry.scope_sources === undefined) return
  const { scopes } = entry
  if (!Array.isArray(scopes) || !scopes.length || !isId(entry.headline_scope)) {
    problems.push("scopes: expected scopes and a headline_scope ID")
    return
  }
  const ids = new Set<string>()
  scopes.forEach((scope: unknown, index) => {
    const at = `scopes[${index}]`
    if (!isRecord(scope) || !isId(scope.id) || ids.has(scope.id) || !nonEmpty(scope.label) ||
      !isId(scope.operation) || !nonEmpty(scope.applies_when) ||
      !["data", "control", "at-rest", "update", "other"].some((value) => value === scope.plane)) {
      problems.push(`${at}: expected a unique scope ID, operation, label, plane and applicability`)
      return
    }
    ids.add(scope.id)
    const { roles, claims, role_coverage: coverage, requirements, dependency_review: review } = scope
    if (!Array.isArray(roles) || !roles.every(isRole) || new Set(roles).size !== roles.length ||
      (roles.includes("peer") && (roles.includes("client") || roles.includes("server"))) ||
      !["complete", "partial", "unreviewed"].some((value) => value === coverage) ||
      (coverage === "unreviewed" ? roles.length !== 0 : roles.length === 0)) {
      problems.push(`${at}: invalid roles or contradictory role coverage`)
      return
    }
    if (!Array.isArray(claims) || !Array.isArray(requirements) || !isRecord(review)) {
      problems.push(`${at}: expected claims, requirements and dependency_review`)
      return
    }
    const claimIds = new Set<string>()
    claims.forEach((claim, i) => {
      const key = checkClaim(claim, roles, sources, entry, `${at}.claims[${i}]`, problems)
      if (!key) return
      if (claimIds.has(key)) problems.push(`${at}: duplicate role and capability ${key}`)
      claimIds.add(key)
    })
    const roleRefs = scope.role_source_refs ?? claims.flatMap((claim) =>
      isRecord(claim) && Array.isArray(claim.source_refs) ? claim.source_refs : [])
    if (!evidence([...new Set(Array.isArray(roleRefs) ? roleRefs : [])], sources) ||
      (coverage !== "unreviewed" && (!Array.isArray(roleRefs) || !roleRefs.length))) {
      problems.push(`${at}: declared roles require valid source references`)
    }
    const requirementIds = new Set<string>()
    requirements.forEach((requirement, i) => {
      const id = checkRequirement(requirement, roles, sources, `${at}.requirements[${i}]`, problems)
      if (!id) return
      if (requirementIds.has(id)) problems.push(`${at}: duplicate requirement ID ${id}`)
      requirementIds.add(id)
    })
    for (const feature of FEATURES) {
      const result = review[feature]
      const uses = requirements.filter((item) => isRecord(item) && item.capability === feature)
      if (result === "partial" || (result === "unreviewed" && !uses.length)) continue
      if (!isRecord(result) || !nonEmpty(result.note) || !evidence(result.source_refs, sources) ||
        !result.source_refs.length ||
        (result.status === "none" ? uses.length !== 0 : result.status !== "complete" || !uses.length)) {
        problems.push(`${at}.dependency_review.${feature}: review must match the requirements and cite evidence`)
      }
    }
  })
  if (!ids.has(entry.headline_scope)) problems.push("headline_scope: missing scope")
}

export function requirementProblems(entries: Entry[]): string[] {
  const byKey = new Map(entries.map((entry) => [`${entry.ecosystem}/${entry.id}`, entry]))
  const aliasKeys = new Map(entries.flatMap((entry) =>
    (entry.aliases ?? []).map((alias) => [alias, `${entry.ecosystem}/${entry.id}`] as const)))
  const problems: string[] = []
  const edges = new Map<string, Set<string>>()
  for (const [key, entry] of byKey) {
    const targets = new Set<string>()
    edges.set(key, targets)
    for (const scope of entry.scopes ?? []) {
      for (const requirement of scope.requirements) {
        if (!("target" in requirement)) continue
        const at = `${key}#${scope.id}/${requirement.id}`
        const resolved = aliasKeys.get(requirement.target) ?? requirement.target
        const supplier = byKey.get(resolved)
        if (!supplier) {
          problems.push(`${at}: missing supplier ${requirement.target}`)
          continue
        }
        targets.add(resolved)
        if (requirement.evaluation.status === "unresolved") continue
        const boundVersion = requirement.evaluation.bound_version
        const release = supplier.versions?.find(({ registry, version }) =>
          registry === requirement.target && version === boundVersion)
        const sources = assessmentSources(release ?? supplier)
        for (const ref of requirement.evaluation.source_refs) {
          const [owner, id] = qualified(ref)
          if (owner && !sources.has(id)) problems.push(`${at}: missing supplier source ${ref}`)
        }
      }
    }
  }
  const done = new Set<string>()
  function visit(key: string, path: Set<string>) {
    if (path.has(key)) {
      problems.push(`${key}: requirement cycle through ${[...path, key].join(" → ")}`)
      return
    }
    if (done.has(key)) return
    path.add(key)
    for (const target of edges.get(key) ?? []) visit(target, path)
    path.delete(key)
    done.add(key)
  }
  for (const key of edges.keys()) visit(key, new Set())
  return problems
}

interface Cell {
  label: string
  status: Status
  note: string
  source_refs: string[]
}

function projectCell(
  label: string, status: Status, note: string, source_refs: string[] = [],
): Cell {
  return { label, status, note, source_refs }
}

function claimCell(entry: Entry, scope: Scope, role: Role, feature: Feature): Cell {
  const claim = scope.claims.find((item) => item.role === role && item.capability === feature)
  const label = feature === "signatures" ? `${scope.label} · signing` : scope.label
  if (!scope.roles.includes(role) && scope.role_coverage === "complete") {
    const sources = scope.role_source_refs ?? [...new Set(scope.claims.flatMap((item) => item.source_refs ?? []))]
    const reason =
      scope.roles.includes("peer") ? "Both endpoints participate as peers in this operation."
        : scope.roles.includes("local") && scope.roles.length === 1 ? "This operation runs locally."
          : `The product has no ${role} role in this operation.`
    return projectCell(label, "not-applicable", reason, sources)
  }
  if (!claim) return projectCell(label, "unknown", "There is no assessment for this role and operation.")
  const capability = "from_capability" in claim ? entry[claim.from_capability] : claim
  return projectCell(label, capability.status, claim.note || capability.note ||
    (capability.status === "unknown" ? "There is no qualifying evidence for this role." : scope.applies_when),
    claim.source_refs)
}

export function groupStatus(group: Requirement[]) {
  const selected = group.filter((requirement) => requirement.selection === "selected")
  if (selected.some(({ evaluation }) => evaluation.status === "met")) return "met"
  if (selected.some(({ evaluation }) => evaluation.status === "setup")) return "setup"
  if (selected.length && group.every(({ selection, evaluation }) =>
    selection !== "unresolved" && evaluation.status === "blocked")) return "blocked"
  return "unresolved"
}

function dependencyCell(scope: Scope, feature: Feature, excluded?: ReadonlySet<string>) {
  const review = scope.dependency_review[feature]
  const requirements = scope.requirements.filter((requirement) => requirement.capability === feature &&
    (!("target" in requirement) || !excluded?.has(requirement.target)))
  const groups = Map.groupBy(requirements, ({ group }) => group)
  const blockingGroups = new Set([...groups].filter(([, group]) => groupStatus(group) === "blocked").map(([key]) => key))
  const waitingOn = requirements.filter(({ group, selection }) => blockingGroups.has(group) && selection === "selected")
  const refs = [...new Set([
    ...(typeof review === "string" ? [] : review.source_refs),
    ...requirements.flatMap(({ source_refs, evaluation }) => [
      ...source_refs,
      ...(evaluation.status === "unresolved" ? [] : evaluation.source_refs),
    ]),
  ])]
  const label = feature === "signatures" ? `${scope.label} · signing` : scope.label
  let cell: Cell
  if (waitingOn.length) {
    cell = projectCell(label, "not-pq", "A selected supplier cannot meet a requirement for this operation.", refs)
  } else if (review === "unreviewed") {
    cell = projectCell(label, "unknown", "Dependencies have not been assessed for this scope.")
  } else if (review === "partial" || [...groups.values()].some((group) => groupStatus(group) === "unresolved")) {
    cell = projectCell(label, "needs-info", "The selected supplier or coverage of its requirements needs review.", refs)
  } else if (review.status === "none") {
    cell = projectCell(label, "not-applicable", review.note, refs)
  } else {
    const setup = [...groups.values()].some((group) => groupStatus(group) === "setup")
    cell = projectCell(label, setup ? "pq-opt-in" : "pq-default", review.note, refs)
  }
  return { ...cell, requirements, waiting_on: waitingOn }
}

function scopeAssessment(entry: Entry, scope: Scope, excluded?: ReadonlySet<string>) {
  // A single assessed capability belongs to this operation even when the headline covers another.
  const exchange = scope.claims.some(({ capability }) => capability === "key_exchange")
  const signing = scope.claims.some(({ capability }) => capability === "signatures")
  const preferSigning = signing === exchange ? entry.key_exchange.status === "not-applicable" : signing
  const feature = preferSigning ? "signatures" : "key_exchange"
  const client = scope.roles.includes("peer") ? "peer" : "client"
  function assessFeature(capability: Feature) {
    return {
      client: claimCell(entry, scope, client, capability),
      server: claimCell(entry, scope, "server", capability),
      ...(scope.roles.includes("local") && { local: claimCell(entry, scope, "local", capability) }),
      dependencies: dependencyCell(scope, capability, excluded),
    }
  }
  const capabilities = {
    key_exchange: assessFeature("key_exchange"),
    signatures: assessFeature("signatures"),
  }
  const { client: initiating, server, dependencies } = capabilities[feature]
  const cells = { client: initiating, server, dependencies }
  return { scope_id: scope.id, label: scope.label, applies_when: scope.applies_when, feature, cells, capabilities }
}

export function assessCells(entry: Entry, excluded?: ReadonlySet<string>) {
  if (entry.dependency_assessment) {
    const dependency = entry.dependency_assessment
    const label =
      entry.applicability?.value === "applicable" && entry.applicability.phase === "build"
        ? "Build-time dependencies"
        : "Runtime dependencies"
    const own = projectCell(label, "not-applicable",
      "The product has no in-scope client or server operation of its own.")
    return {
      version: 3, policy_date: "2026-12-04", dependency_fragment: "#dependencies",
      scope_id: null, label, applies_when: null, feature: null, capabilities: null,
      cells: {
        client: own, server: own,
        dependencies: {
          ...projectCell(label, dependency.status, dependency.note),
          requirements: [],
          waiting_on: dependency.waiting_on,
        },
      },
    }
  }
  const scope = entry.scopes?.find(({ id }) => id === entry.headline_scope)
  const method = { version: 2, policy_date: "2026-12-03", dependency_fragment: "#dependencies" } as const
  if (scope) return { ...method, ...scopeAssessment(entry, scope, excluded) }
  const nonCrypto = entry.uses_public_key_crypto === "no" &&
    entry.key_exchange.status === "not-applicable" && entry.signatures.status === "not-applicable"
  const label = nonCrypto ? "Documented operation" : "Operation unreviewed"
  const cell = projectCell(label, nonCrypto ? "not-applicable" : "unknown",
    nonCrypto ? entry.applicability?.reason || entry.key_exchange.note || entry.summary : "This role and operation have not been assessed.")
  return {
    ...method,
    scope_id: null,
    label,
    applies_when: null,
    feature: null,
    cells: {
      client: cell,
      server: cell,
      dependencies: {
        ...cell,
        note: nonCrypto ? cell.note : "Dependencies have not been assessed for this scope.",
        requirements: [],
        waiting_on: [],
      },
    },
    capabilities: null,
  }
}

export function assessAdditionalScopes(entry: Entry, excluded?: ReadonlySet<string>) {
  return (entry.scopes ?? []).filter(({ id }) => id !== entry.headline_scope)
    .map((scope) => scopeAssessment(entry, scope, excluded))
}

export function cellLabel(role: CellRole, status: Status): string {
  if (role === "dependencies" && status === "not-pq") return "Blocked"
  if (role === "dependencies" && status === "pq-default") return "Requirements met"
  return CELL_LABELS[status]
}
