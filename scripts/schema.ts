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
] as const
type Kind = (typeof KINDS)[number]

interface Source {
  url: string
  title: string
  published: string | null
  accessed: string
  quote?: string
}

export interface Capability {
  status: Status
  since_version: string | null
  algorithm: string | null
  note: string
  sources: Source[]
}

interface EndpointCheck {
  kind: "tls" | "ssh"
  host: string
  port: number
}

const RESPONSIBILITIES = ["provider-managed", "customer-configured", "shared"] as const
const RESOURCE_SCOPES = ["new-and-existing", "new-only", "existing-need-action", "unknown"] as const

export interface Entry {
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
}
const ID_PATTERN = /^[a-z0-9][a-z0-9._@/-]*$/

// A bare DNS name keeps published command arguments literal.
const HOST_PATTERN =
  /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z](?:[a-z0-9-]{0,61}[a-z0-9])?$/i

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

export function claimsEvidence(status: unknown): boolean {
  return status !== "unknown" && status !== "not-applicable"
}

function checkCapability(label: string, value: unknown, problems: string[]): void {
  if (!isRecord(value)) {
    problems.push(`${label}: must be an object`)
    return
  }
  const status = value.status
  if (!isStatus(status)) {
    problems.push(`${label}.status: must be one of ${Object.keys(STATUS_LABELS).join(", ")}`)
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
    const quote = source.quote
    if (quote !== undefined && typeof quote !== "string") {
      problems.push(`${at}.quote: must be a string when present`)
    }
  })
}

function nonEmpty(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0
}

function httpsUrl(value: unknown): boolean {
  if (typeof value !== "string" || !value.startsWith("https://") || !URL.canParse(value)) {
    return false
  }
  const url = new URL(value)
  return !url.username && !url.password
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
export function entryProblems(value: unknown): string[] {
  const problems: string[] = []
  if (!isRecord(value)) return ["entry must be an object"]
  const id = value.id
  if (typeof id !== "string" || !ID_PATTERN.test(id)) problems.push("id: lowercase slug required")
  for (const key of ["name", "ecosystem", "summary"]) {
    if (typeof value[key] !== "string" || value[key] === "") problems.push(`${key}: required`)
  }
  const kind = value.kind
  if (typeof kind !== "string" || !(KINDS as readonly string[]).includes(kind)) {
    problems.push(`kind: must be one of ${KINDS.join(", ")}`)
  }
  for (const key of ["vendor", "parent"]) {
    const field = value[key]
    if (field !== null && typeof field !== "string") problems.push(`${key}: string or null`)
  }
  const uses = value.uses_public_key_crypto
  if (uses !== "yes" && uses !== "no" && uses !== "indirect") {
    problems.push("uses_public_key_crypto: must be yes, no or indirect")
  }
  checkCapability("key_exchange", value.key_exchange, problems)
  checkCapability("signatures", value.signatures, problems)
  const verified = value.last_verified
  if (typeof verified !== "string" || !DATE_PATTERN.test(verified)) {
    problems.push("last_verified: must be YYYY-MM-DD")
  }
  const confidence = value.confidence
  if (typeof confidence !== "string" || !(CONFIDENCES as readonly string[]).includes(confidence)) {
    problems.push(`confidence: must be one of ${CONFIDENCES.join(", ")}`)
  }
  checkGuidance(value, problems)
  return problems
}

export function isEntry(value: unknown): value is Entry {
  return entryProblems(value).length === 0
}
