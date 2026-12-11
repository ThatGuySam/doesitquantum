import { isAppEcosystem, isCatalogId, matchesSegment } from "./identity"
import { calendarDate, httpsUrl, isRecord, nonEmpty, type Capability, type Entry, type Source, type Status } from "./schema"
import { distributionCoordinate, isDistribution, isStoreCoordinate, type Distribution } from "./platforms"
import type { Scope } from "./assessment"

export const APPLICABLE_REASONS = ["direct", "dependency", "unreviewed"] as const
export const INAPPLICABLE_REASONS = [
  "no-network-no-public-key", "build-time-only", "types-or-data-only",
  "platform-binary-of-parent", "symmetric-or-hash-only", "local-only",
] as const

export const NETWORK_PHASES = ["runtime", "build", "both"] as const
export type NetworkPhase = (typeof NETWORK_PHASES)[number]
export const NETWORK_PHASE_LABEL: Record<NetworkPhase, string> = {
  runtime: "Runtime", build: "Build, install or development", both: "Build time and runtime",
}
function isNetworkPhase(value: unknown): value is NetworkPhase {
  return NETWORK_PHASES.some((phase) => value === phase)
}
type Reason<Codes extends readonly string[]> = { reason_code: Codes[number]; reason: string }
export type Applicability =
  | ({ value: "applicable"; phase?: NetworkPhase } & Reason<typeof APPLICABLE_REASONS>)
  | ({ value: "not-applicable" } & Reason<typeof INAPPLICABLE_REASONS>)

const DEPENDENCY_BASES = ["declared", "bundled-observed", "fingerprint-matched", "inferred"] as const
const DEPENDENCY_RELATIONSHIPS = ["component", "fallback", "context"] as const

export interface DirectDependency {
  target: string
  constraint: string
  usage: "runtime" | "possible"
  phase?: NetworkPhase
  source: string
  basis?: typeof DEPENDENCY_BASES[number]
  relationship?: typeof DEPENDENCY_RELATIONSHIPS[number]
  scope?: string
}

export function dependencyPhase(edge: DirectDependency): NetworkPhase | undefined {
  return edge.phase ?? (edge.usage === "runtime" ? "runtime" : undefined)
}

export interface VersionNote {
  version: string
  released: string | null
  source: string
  key_exchange: Capability
  signatures: Capability
  summary: string
  scope_sources?: Source[]
  scopes?: Scope[]
  headline_scope?: string
  statements?: Entry["statements"]
  statement_hosts?: string[]
  docs_url?: string
  console_url?: string
  registry?: string
  dependencies?: DirectDependency[]
  applicability?: Applicability
}

export interface ProductFields {
  description: string | null
  description_source: string | null
  latest_known_version: string | null
  latest_known_version_source: string | null
  latest_known_version_checked: string | null
  status_changed: string
  applicability: Applicability
  aliases: string[]
  upstream_url?: string
  registry?: string
  distributions?: Distribution[]
  versions?: VersionNote[]
  dependencies?: DirectDependency[]
}

export interface DependencyAssessment {
  status: Status
  note: string
  waiting_on: { target: string; constraint: string; version: string | null; status: Status; source: string; url: string; phase?: NetworkPhase }[]
}

export const PRODUCT_KEYS = [
  "description", "description_source", "latest_known_version", "latest_known_version_source",
  "latest_known_version_checked", "status_changed", "applicability", "aliases",
  "versions", "dependencies", "registry", "upstream_url", "distributions",
]

export function catalogKey(value: unknown): value is string {
  if (typeof value !== "string") return false
  const slash = value.indexOf("/")
  const ecosystem = value.slice(0, slash)
  return slash > 0 && /^[a-z][a-z0-9-]*$/.test(ecosystem) &&
    isCatalogId(value.slice(slash + 1), ecosystem)
}

export function dependencyTargetKey(value: unknown): value is string {
  if (catalogKey(value)) return true
  return typeof value === "string" && value.startsWith("homebrew/") &&
    matchesSegment(value.slice("homebrew/".length), /^[a-z0-9][a-z0-9._@+-]*$/)
}

export function plainSentence(value: unknown): value is string {
  return typeof value === "string" && value.length <= 120 && /^(?!\s)[^\r\n<>]+[.!?]$/.test(value) &&
    !/[.!?]\s+[A-Z][a-z]+\s+[a-z]/.test(value.replace(/\b(?:e\.g|i\.e|Node\.js)\./g, ""))
}

export function checkProduct(value: Record<string, unknown>, problems: string[]) {
  const { description, description_source, latest_known_version, latest_known_version_source,
    latest_known_version_checked, status_changed, aliases } = value
  if (description === null ? description_source !== null :
    !plainSentence(description) || /\b(?:post[- ]quantum|quantum[- ]safe|not applicable|needs (?:setup|info))\b/i.test(description) ||
    !httpsUrl(description_source)) {
    problems.push("description: expected a sourced plain sentence of at most 120 characters or null")
  }
  if (latest_known_version !== null && (!nonEmpty(latest_known_version) ||
    !httpsUrl(latest_known_version_source) || !calendarDate(latest_known_version_checked))) {
    problems.push("latest_known_version: expected a version, HTTPS source and check date")
  }
  if (latest_known_version === null &&
    !((latest_known_version_source === null && latest_known_version_checked === null) ||
      (httpsUrl(latest_known_version_source) && calendarDate(latest_known_version_checked)))) {
    problems.push("latest_known_version: include both source and check date for a completed lookup, or leave both null")
  }
  if (!calendarDate(status_changed)) problems.push("status_changed: must be YYYY-MM-DD")
  checkApplicability(value, problems)
  if (!Array.isArray(aliases) || !aliases.every(catalogKey) || new Set(aliases).size !== aliases.length) {
    problems.push("aliases: expected unique former ecosystem/id paths")
  }
  if (value.upstream_url !== undefined && !httpsUrl(value.upstream_url)) problems.push("upstream_url: expected HTTPS")
  const { distributions, registry } = value
  const appEcosystem = typeof value.ecosystem === "string" && isAppEcosystem(value.ecosystem)
  if (appEcosystem || distributions !== undefined || isStoreCoordinate(registry)) {
    if (!Array.isArray(distributions) || !distributions.length || !distributions.every(isDistribution) ||
      new Set(distributions.map(({ platform, store, id }) => `${platform}/${store}/${id.toLowerCase()}`)).size !== distributions.length) {
      problems.push("distributions: expected unique distribution records with valid platform, store, ID, and HTTPS URL")
    } else if (!distributions.some((distribution) => distributionCoordinate(distribution) === registry)) {
      problems.push("registry: must match a distribution")
    }
  }
  checkRegistryMetadata(value, problems)
}

export function checkApplicability(value: Record<string, unknown>, problems: string[], prefix = "") {
  const { applicability } = value
  const allowedReasons = isRecord(applicability) && applicability.value === "applicable"
    ? APPLICABLE_REASONS : INAPPLICABLE_REASONS
  if (!isRecord(applicability) || !["applicable", "not-applicable"].includes(String(applicability.value)) ||
    !allowedReasons.some((code) => code === applicability.reason_code) || !plainSentence(applicability.reason)) {
    problems.push(`${prefix}applicability: expected a valid reason code and one plain sentence`)
  } else if (applicability.value === "not-applicable" &&
    [value.key_exchange, value.signatures].some((capability) => isRecord(capability) && capability.status !== "not-applicable")) {
    problems.push(`${prefix}applicability: both capabilities must be not-applicable for an inapplicable product`)
  }
  if (isRecord(applicability) && applicability.phase !== undefined &&
    (applicability.value !== "applicable" || !isNetworkPhase(applicability.phase))) {
    problems.push(`${prefix}applicability.phase: expected runtime, build or both on an applicable entry`)
  }
  if (isRecord(applicability) && applicability.reason_code === "local-only") {
    const sources = [value.key_exchange, value.signatures].flatMap((capability) =>
      isRecord(capability) && Array.isArray(capability.sources) ? capability.sources : [])
      .concat(Array.isArray(value.scope_sources) ? value.scope_sources : [])
    if (!sources.some((source) => isRecord(source) && httpsUrl(source.url) && nonEmpty(source.quote))) {
      problems.push(`${prefix}applicability.local-only: cite a source with a quote showing the local-only scope`)
    }
  }
}

export function checkRegistryMetadata(value: Record<string, unknown>, problems: string[], prefix = "") {
  const { dependencies } = value
  if (value.registry !== undefined && !catalogKey(value.registry) && !isStoreCoordinate(value.registry)) {
    problems.push(`${prefix}registry: expected ecosystem/coordinate`)
  }
  if (dependencies !== undefined && (!Array.isArray(dependencies) || !dependencies.every((dep) =>
    isRecord(dep) && dependencyTargetKey(dep.target) && nonEmpty(dep.constraint) &&
    (dep.usage === "runtime" || dep.usage === "possible") && httpsUrl(dep.source)))) {
    problems.push(`${prefix}dependencies: expected catalog targets, constraints, usage and registry sources`)
  }
  if (Array.isArray(dependencies)) {
    dependencies.forEach((dep: unknown, index) => {
      if (isRecord(dep) && dep.phase !== undefined && !isNetworkPhase(dep.phase)) {
        problems.push(`${prefix}dependencies[${index}].phase: expected runtime, build or both`)
      }
      if (isRecord(dep) && dep.basis !== undefined && !DEPENDENCY_BASES.some((basis) => basis === dep.basis)) {
        problems.push(`${prefix}dependencies[${index}].basis: expected ${DEPENDENCY_BASES.join(", ")}`)
      }
      if (isRecord(dep) && dep.relationship !== undefined &&
        !DEPENDENCY_RELATIONSHIPS.some((relationship) => relationship === dep.relationship)) {
        problems.push(`${prefix}dependencies[${index}].relationship: expected ${DEPENDENCY_RELATIONSHIPS.join(", ")}`)
      }
      if (isRecord(dep) && dep.scope !== undefined && !nonEmpty(dep.scope)) {
        problems.push(`${prefix}dependencies[${index}].scope: expected a non-empty description`)
      }
    })
  }
}
