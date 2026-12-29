import { checkPlatformEvidence, checkSourcePlatforms, type Platform, type PlatformEvidence } from "./platforms"
import { isAppEcosystem, isCatalogId, matchesSegment, SLUG } from "./identity"
import { checkScopes, type Scope } from "./assessment"
import { catalogKey, checkApplicability, checkProduct, checkRegistryMetadata, type DependencyAssessment, type ProductFields } from "./product"

/** Status wording for the public catalog and generated README.
 * @public
 */
export const STATUS_LABELS = {
  "pq-default": "Post-quantum by default",
  "pq-opt-in": "Available with setup",
  "not-pq": "Not post-quantum",
  "needs-info": "Needs more info",
  "not-applicable": "Not applicable",
  unknown: "Unknown",
} as const
export function isStatus(value: unknown): value is Status {
  return typeof value === "string" && Object.hasOwn(STATUS_LABELS, value)
}
export type Status = keyof typeof STATUS_LABELS

export const SETUP_REQUIREMENTS = [
  "flag", "setting", "preview", "private-pki", "admin-policy", "api-call", "client-upgrade-config", "signing-key",
] as const
export type SetupRequirement = (typeof SETUP_REQUIREMENTS)[number]

export function isSetupRequirement(value: unknown): value is SetupRequirement {
  return (SETUP_REQUIREMENTS as readonly unknown[]).includes(value)
}

export function isSetupRequirementFor(capability: "key_exchange" | "signatures", value: unknown): value is SetupRequirement {
  return isSetupRequirement(value) && (value !== "signing-key" || capability === "signatures")
}

const CONFIDENCES = ["primary", "observed", "secondary", "unverified"] as const
type Confidence = (typeof CONFIDENCES)[number]

const KINDS = [
  "software",
  "package",
  "os",
  "cloud-service",
  "runtime",
  "server",
  "protocol",
  "app",
  "algorithm",
] as const
type Kind = (typeof KINDS)[number]

export interface Source {
  id?: string
  url: string
  title: string
  published: string | null
  accessed: string
  quote?: string
  platforms?: Platform[]
}

const STATEMENT_KINDS = [
  "announcement", "roadmap", "status", "documentation", "release-notes", "policy",
] as const

export interface Statement extends Source {
  publisher: string
  kind: (typeof STATEMENT_KINDS)[number]
  quote: string
  target_date?: string
}

export interface Capability {
  status: Status
  since_version: string | null
  algorithm: string | null
  note: string
  sources: Source[]
  requires?: SetupRequirement[]
  platform_evidence?: PlatformEvidence[]
  inference?: DependencyInference
}

export interface DependencyInference {
  basis: "inferred-from-dependency"
  confidence: "inferred"
  replaceable: true
  target: string
  supplier: string
  scope: string
  binding: string
}

export function isDependencyInference(value: unknown): value is DependencyInference {
  return isRecord(value) && value.basis === "inferred-from-dependency" && value.confidence === "inferred" &&
    value.replaceable === true && catalogKey(value.target) && nonEmpty(value.supplier) &&
    nonEmpty(value.scope) && nonEmpty(value.binding)
}

interface EndpointCheck {
  kind: "tls" | "ssh"
  host: string
  port: number
}

const RESPONSIBILITIES = ["provider-managed", "customer-configured", "shared"] as const
const RESOURCE_SCOPES = ["new-and-existing", "new-only", "existing-need-action", "unknown"] as const

interface ListCredit {
  name: string
  publisher: string
  url: string
  record_url?: string
  license: string
  license_url: string
  terms_url: string
  notice: string
  snapshot: {
    url: string
    date: string
    sha256: string
  }
  record: {
    key: string
    scope: string
    accessed: string
    observed: string
    method: string
    normalization: string
    fields: Record<string, string | number | boolean | null>
  }
}

export interface Entry extends Partial<ProductFields> {
  schema_version?: 3
  priority?: "high" | "low"
  dependency_assessment?: DependencyAssessment
  id: string
  name: string
  kind: Kind
  ecosystem: string
  vendor: string | null
  parent: string | null
  uses_public_key_crypto: "yes" | "no" | "indirect"
  key_exchange: Capability
  signatures: Capability
  summary: string
  last_verified: string
  confidence: Confidence
  responsibility?: (typeof RESPONSIBILITIES)[number]
  responsibility_note?: string
  applies_to?: (typeof RESOURCE_SCOPES)[number]
  effective?: string
  how_to_check?: string
  console_url?: string
  docs_url?: string
  docs_title?: string
  check?: EndpointCheck[]
  statement_hosts?: string[]
  statements?: Statement[]
  list_credits?: Record<string, ListCredit>
  headline_scope?: string
  scopes?: Scope[]
  scope_sources?: Source[]
}
// A bare DNS name keeps published command arguments literal.
const HOST_PATTERN =
  /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z](?:[a-z0-9-]{0,61}[a-z0-9])?$/i

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

export function canonical(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonical)
  if (isRecord(value)) return Object.fromEntries(Object.keys(value).sort().map((key) => [key, canonical(value[key])]))
  return value
}

export function sameValue(a: unknown, b: unknown): boolean {
  return JSON.stringify(canonical(a)) === JSON.stringify(canonical(b))
}

export function claimsEvidence(status: unknown): boolean {
  return status !== "unknown" && status !== "not-applicable"
}

export function isCapability(value: unknown): value is Capability {
  const problems: string[] = []
  checkCapability("capability", value, problems)
  return problems.length === 0
}

function checkCapability(label: string, value: unknown, problems: string[], allowPendingSetup = false): void {
  if (!isRecord(value)) {
    problems.push(`${label}: must be an object`)
    return
  }
  const status = value.status
  if (!isStatus(status)) {
    problems.push(`${label}.status: must be one of ${Object.keys(STATUS_LABELS).join(", ")}`)
  }
  if (value.inference !== undefined && (status !== "not-pq" || !isDependencyInference(value.inference))) {
    problems.push(`${label}.inference: expected dependency inference provenance on not-pq`)
  }
  const requires = value.requires
  if (requires !== undefined && (!Array.isArray(requires) || !requires.every(isSetupRequirement) ||
    new Set(requires).size !== requires.length)) {
    problems.push(`${label}.requires: expected unique values from ${SETUP_REQUIREMENTS.join(", ")}`)
  } else if (Array.isArray(requires) && (label === "key_exchange" || label.endsWith(".key_exchange")) &&
    requires.some((value) => !isSetupRequirementFor("key_exchange", value))) {
    problems.push(`${label}.requires: signing-key applies only to signatures`)
  } else if (status !== "pq-opt-in" && !(allowPendingSetup && status === "pq-default") &&
    Array.isArray(requires) && requires.length > 0) {
    problems.push(`${label}.requires: setup requirements need pq-opt-in`)
  }
  for (const key of ["since_version", "algorithm"]) {
    const field = value[key]
    if (field !== null && typeof field !== "string") {
      problems.push(`${label}.${key}: must be a string or null`)
    }
  }
  if (typeof value.note !== "string") problems.push(`${label}.note: must be a string`)
  if (status === "needs-info" && !nonEmpty(value.note)) {
    problems.push(`${label}.note: explain what evidence is missing or conflicting`)
  }
  const sources = value.sources
  if (!Array.isArray(sources)) {
    problems.push(`${label}.sources: must be an array`)
    return
  }
  // The rule that keeps the catalog honest: a claim needs evidence someone can open.
  if (claimsEvidence(status) && sources.length === 0) {
    problems.push(`${label}: status "${String(status)}" needs at least one source`)
  }
  sources.forEach((source, index) => {
    const at = `${label}.sources[${index}]`
    if (!isRecord(source)) {
      problems.push(`${at}: must be an object`)
      return
    }
    const url = source.url
    if (typeof url !== "string" || !url.startsWith("https://") || !URL.canParse(url)) {
      problems.push(`${at}.url: must be an https URL`)
    }
    if (typeof source.title !== "string" || source.title === "") {
      problems.push(`${at}.title: required`)
    }
    const accessed = source.accessed
    if (typeof accessed !== "string" || !DATE_PATTERN.test(accessed)) {
      problems.push(`${at}.accessed: must be YYYY-MM-DD`)
    }
    const published = source.published
    if (published !== null && typeof published !== "string") {
      problems.push(`${at}.published: must be a string or null`)
    }
    checkSourcePlatforms(source, at, problems)
    const quote = source.quote
    if (quote !== undefined && typeof quote !== "string") {
      problems.push(`${at}.quote: must be a string when present`)
    }
  })
}

export function greenEvidenceProblems(entry: Pick<Entry, "key_exchange" | "signatures" | "confidence">): string[] {
  return (["key_exchange", "signatures"] as const).flatMap((field) => {
    const capability = entry[field]
    if (capability.status !== "pq-default") return []
    const problems = []
    if (entry.confidence === "unverified") problems.push(`${field}: pq-default needs verified confidence`)
    if (!capability.sources.some(({ quote }) => nonEmpty(quote))) problems.push(`${field}: pq-default needs a quoted source`)
    return problems
  })
}

export function nonEmpty(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0
}

export function httpsUrl(value: unknown): value is string {
  if (typeof value !== "string" || !value.startsWith("https://") || !URL.canParse(value)) {
    return false
  }
  const url = new URL(value)
  return !url.username && !url.password
}

export function utcTimestamp(value: unknown): value is string {
  if (typeof value !== "string") return false
  const time = Date.parse(value)
  return Number.isFinite(time) && new Date(time).toISOString() === value
}

export function calendarDate(value: unknown): value is string {
  return typeof value === "string" && DATE_PATTERN.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().startsWith(value)
}

const REPOSITORY_HOSTS = ["github.com", "gitlab.com", "raw.githubusercontent.com", "api.github.com"]

function publisherHost(value: unknown): value is string {
  if (typeof value !== "string") return false
  const [host = "", owner, ...rest] = value.toLowerCase().split("/")
  return REPOSITORY_HOSTS.includes(host)
    ? rest.length === 0 && typeof owner === "string" && /^[a-z0-9][a-z0-9_-]*$/.test(owner)
    : owner === undefined && HOST_PATTERN.test(host)
}

function checkListCredits(value: unknown, problems: string[]): void {
  if (value === undefined) return
  if (!isRecord(value)) {
    problems.push("list_credits: expected an object keyed by list ID")
    return
  }
  const credits = Object.entries(value)
  if (credits.length === 0) {
    problems.push("list_credits: expected at least one credit")
    return
  }
  for (const [id, credit] of credits) {
    const at = `list_credits.${id}`
    if (!matchesSegment(id, SLUG) || !isRecord(credit)) {
      problems.push(`${at}: expected a valid list ID and credit object`)
      continue
    }
    for (const field of ["name", "publisher", "license", "notice"]) {
      if (!nonEmpty(credit[field])) problems.push(`${at}.${field}: required`)
    }
    for (const field of ["url", "license_url", "terms_url"]) {
      if (!httpsUrl(credit[field])) problems.push(`${at}.${field}: expected an HTTPS URL`)
    }
    if (credit.record_url !== undefined && !httpsUrl(credit.record_url)) {
      problems.push(`${at}.record_url: expected an HTTPS URL`)
    }

    const { snapshot, record } = credit
    if (
      !isRecord(snapshot) ||
      !httpsUrl(snapshot.url) ||
      !calendarDate(snapshot.date) ||
      typeof snapshot.sha256 !== "string" ||
      !/^[a-f0-9]{64}$/.test(snapshot.sha256)
    ) {
      problems.push(`${at}.snapshot: expected an HTTPS URL, date and SHA-256`)
    }
    if (
      !isRecord(record) ||
      !calendarDate(record.accessed) ||
      !calendarDate(record.observed) ||
      record.observed > record.accessed
    ) {
      problems.push(`${at}.record: expected an observation and access date in chronological order`)
      continue
    }
    if (
      isRecord(snapshot) &&
      calendarDate(snapshot.date) &&
      (snapshot.date < record.observed || snapshot.date > record.accessed)
    ) {
      problems.push(`${at}.snapshot.date: expected a date between observation and access`)
    }
    for (const field of ["key", "scope", "method", "normalization"]) {
      if (!nonEmpty(record[field])) problems.push(`${at}.record.${field}: required`)
    }
    if (
      !isRecord(record.fields) ||
      Object.keys(record.fields).length === 0 ||
      Object.values(record.fields).some(
        (field) =>
          field !== null &&
          typeof field !== "string" &&
          typeof field !== "boolean" &&
          !(typeof field === "number" && Number.isFinite(field)),
      )
    ) {
      problems.push(`${at}.record.fields: expected non-empty scalar fields from the source record`)
    }
  }
}

function checkStatements(entry: Record<string, unknown>, problems: string[]): void {
  const hosts = new Set<string>()
  for (const field of [entry.docs_url, entry.console_url]) {
    if (typeof field === "string" && httpsUrl(field)) {
      const host = new URL(field).hostname
      if (publisherHost(host)) hosts.add(host)
    }
  }
  if (entry.statement_hosts !== undefined) {
    if (!Array.isArray(entry.statement_hosts) || !entry.statement_hosts.every(publisherHost)) {
      problems.push("statement_hosts: expected publisher hostnames or shared repository hosts with an owner")
    } else {
      for (const host of entry.statement_hosts) hosts.add(host.toLowerCase())
    }
  }
  if (entry.statements === undefined) return
  if (!Array.isArray(entry.statements)) {
    problems.push("statements: must be an array")
    return
  }
  let previousDate = "\uffff"
  const urls = new Set<string>()
  entry.statements.forEach((statement: unknown, index) => {
    const at = `statements[${index}]`
    if (!isRecord(statement)) {
      problems.push(`${at}: must be an object`)
      return
    }
    if (typeof statement.url === "string" && httpsUrl(statement.url)) {
      const url = new URL(statement.url)
      const repository = REPOSITORY_HOSTS.includes(url.hostname)
      const path = url.pathname.toLowerCase().split("/")
      const owner = url.hostname === "api.github.com" ? path[2] : path[1]
      const repo = url.hostname === "api.github.com" ? path[3] : path[2]
      const allowed = repository
        ? repo && owner && hosts.has(`${url.hostname}/${owner}`) &&
          (url.hostname !== "api.github.com" || path[1] === "repos")
        : hosts.has(url.hostname)
      if (!allowed) {
        problems.push(`${at}.url: use an official publisher host listed for this entry`)
      }
      if (urls.has(url.href)) problems.push(`${at}.url: duplicate statement`)
      urls.add(url.href)
    } else {
      problems.push(`${at}.url: must be an https URL without credentials`)
    }
    checkSourcePlatforms(statement, at, problems)
    for (const field of ["title", "publisher", "quote"]) {
      if (!nonEmpty(statement[field])) problems.push(`${at}.${field}: required`)
    }
    if (!(STATEMENT_KINDS as readonly unknown[]).includes(statement.kind)) {
      problems.push(`${at}.kind: must be one of ${STATEMENT_KINDS.join(", ")}`)
    }
    if (!calendarDate(statement.accessed)) problems.push(`${at}.accessed: must be YYYY-MM-DD`)
    const published = statement.published
    if (published !== null && !calendarDate(published)) {
      problems.push(`${at}.published: must be YYYY-MM-DD or null`)
    } else {
      const date = published ?? ""
      if (date > previousDate) problems.push(`${at}.published: order statements newest first`)
      if (calendarDate(statement.accessed) && date > statement.accessed) {
        problems.push(`${at}.published: must be on or before the access date`)
      }
      previousDate = date
    }
    const target = statement.target_date
    if (target !== undefined && !calendarDate(target) && !(typeof target === "string" && /^\d{4}$/.test(target))) {
      problems.push(`${at}.target_date: must be YYYY or YYYY-MM-DD when present`)
    }
  })
}

function checkGuidance(value: Record<string, unknown>, problems: string[]): void {
  for (const [field, allowed] of [
    ["responsibility", RESPONSIBILITIES],
    ["applies_to", RESOURCE_SCOPES],
  ] as const) {
    const option = value[field]
    if (option !== undefined && !(allowed as readonly unknown[]).includes(option)) {
      problems.push(`${field}: must be one of ${allowed.join(", ")}`)
    }
  }
  for (const field of ["responsibility_note", "effective", "how_to_check", "docs_title"]) {
    if (value[field] !== undefined && !nonEmpty(value[field])) {
      problems.push(`${field}: must be a non-empty string`)
    }
  }
  if (value.responsibility === "shared" && !nonEmpty(value.responsibility_note)) {
    problems.push("responsibility_note: explain which parts each party manages")
  }
  if (value.docs_title !== undefined && value.docs_url === undefined) {
    problems.push("docs_title: requires docs_url")
  }
  for (const field of ["console_url", "docs_url"]) {
    if (value[field] !== undefined && !httpsUrl(value[field])) {
      problems.push(`${field}: must be an https URL without credentials`)
    }
  }
  if (value.check === undefined) return
  if (!Array.isArray(value.check) || value.check.length === 0) {
    problems.push("check: must be a non-empty array")
    return
  }
  value.check.forEach((endpoint, index) => {
    if (
      !isRecord(endpoint) ||
      (endpoint.kind !== "tls" && endpoint.kind !== "ssh") ||
      typeof endpoint.host !== "string" ||
      !HOST_PATTERN.test(endpoint.host) ||
      typeof endpoint.port !== "number" ||
      !Number.isInteger(endpoint.port) ||
      endpoint.port < 1 ||
      endpoint.port > 65535
    ) {
      problems.push(
        `check[${index}]: expected tls or ssh, a DNS hostname, and a port from 1 to 65535`,
      )
    }
  })
}

/** Returns a list of problems; an empty list means the value is a valid entry. */
export function entryProblems(value: unknown, { allowPendingSetup = false } = {}): string[] {
  const problems: string[] = []
  if (!isRecord(value)) return ["entry must be an object"]
  const id = value.id
  if (!isCatalogId(id, value.ecosystem)) problems.push("id: expected URL-safe catalog path segments")
  if (typeof value.ecosystem === "string" && !matchesSegment(value.ecosystem, SLUG)) {
    problems.push("ecosystem: expected a lowercase path segment")
  }
  for (const key of ["name", "ecosystem", "summary"]) {
    if (typeof value[key] !== "string" || value[key] === "") problems.push(`${key}: required`)
  }
  const kind = value.kind
  if (typeof kind !== "string" || !(KINDS as readonly string[]).includes(kind)) {
    problems.push(`kind: must be one of ${KINDS.join(", ")}`)
  }
  if (value.priority !== undefined && ((value.priority !== "high" && value.priority !== "low") ||
    typeof value.ecosystem !== "string" || !isAppEcosystem(value.ecosystem) || kind !== "app")) {
    problems.push("priority: expected high or low on an app entry")
  }
  if (value.vendor !== null && typeof value.vendor !== "string") problems.push("vendor: string or null")
  if (value.parent !== null && !isCatalogId(value.parent, value.ecosystem)) {
    problems.push("parent: expected URL-safe catalog path segments or null")
  }
  const uses = value.uses_public_key_crypto
  if (uses !== "yes" && uses !== "no" && uses !== "indirect") {
    problems.push("uses_public_key_crypto: must be yes, no or indirect")
  }
  checkCapability("key_exchange", value.key_exchange, problems, allowPendingSetup)
  checkCapability("signatures", value.signatures, problems, allowPendingSetup)
  checkPlatformEvidence(value, problems)
  const verified = value.last_verified
  if (typeof verified !== "string" || !DATE_PATTERN.test(verified)) {
    problems.push("last_verified: must be YYYY-MM-DD")
  }
  const confidence = value.confidence
  if (typeof confidence !== "string" || !(CONFIDENCES as readonly string[]).includes(confidence)) {
    problems.push(`confidence: must be one of ${CONFIDENCES.join(", ")}`)
  }
  if (value.schema_version === 3) {
    checkProduct(value, problems)
    if (value.versions !== undefined) {
      const versions = value.versions
      if (!Array.isArray(versions) || !versions.length) {
        problems.push("versions: expected at least one version note")
      } else {
        const seen = new Set<string>()
        versions.forEach((version, index) => {
          const at = `versions[${index}]`
          if (!isRecord(version) || !nonEmpty(version.version) || seen.has(version.version) ||
              !httpsUrl(version.source) || !nonEmpty(version.summary) ||
              (version.released !== null && !calendarDate(version.released))) {
            problems.push(`${at}: expected a unique version, summary, source and date or null`)
            return
          }
          seen.add(version.version)
          checkCapability(`${at}.key_exchange`, version.key_exchange, problems)
          checkCapability(`${at}.signatures`, version.signatures, problems)
          checkRegistryMetadata(version, problems, `${at}.`)
          if (version.applicability !== undefined) checkApplicability(version, problems, `${at}.`)
          checkPlatformEvidence({ ...version, ecosystem: value.ecosystem }, problems, `${at}.`)
          checkScopes(version, problems)
          checkStatements({ ...value, ...version, statements: version.statements }, problems)
        })
      }
    }
  }
  checkGuidance(value, problems)
  checkListCredits(value.list_credits, problems)
  checkStatements(value, problems)
  checkScopes(value, problems)
  return problems
}

export function isEntry(value: unknown, options?: Parameters<typeof entryProblems>[1]): value is Entry {
  return entryProblems(value, options).length === 0
}
