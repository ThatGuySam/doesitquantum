/** Status wording for the public catalog and generated README.
 * @public
 */
export const STATUS_LABELS = {
  "pq-default": "Post-quantum by default",
  "pq-opt-in": "Available with setup",
  "not-pq": "Not post-quantum",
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
}
const ID_PATTERN = /^[a-z0-9][a-z0-9._@/-]*$/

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
  return problems
}

export function isEntry(value: unknown): value is Entry {
  return entryProblems(value).length === 0
}
