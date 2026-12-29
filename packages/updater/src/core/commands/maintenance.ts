import { distributionCoordinate } from "../../../../../scripts/platforms"
import type { DirectDependency, ProductFields, VersionNote } from "../../../../../scripts/product"
import { calendarDate, claimsEvidence, nonEmpty, type Source, type Status } from "../../../../../scripts/schema"
import { normalizeKey } from "../map"
import { compareText, type CatalogInput } from "../types"
import { goHistory } from "./go-history"
import { versionTarget } from "./versions"

export interface ReviewOptions {
  date?: string
  maxAgeDays?: number
  limit?: number
}

const DAY = 86_400_000
// Put dated records due for review ahead of open research for unknown capabilities.
const reasons = ["invalid-date", "future-date", "missing-date", "moving-release", "stale", "missing-quote", "missing-source"] as const
type Reason = typeof reasons[number]
interface Finding {
  key: string
  field: string
  reason: Reason
  date: string | null
  age_days: number | null
  url?: string
  status?: Status
}

// A release lookup may move tomorrow. Keep it for update discovery, not as
// the sole evidence for a historical release or a quoted version identifier.
function movingRelease(url: string, quote?: string) {
  if (!url.includes("latest")) return false
  const target = URL.parse(url)
  if (!target || target.protocol !== "https:") return false
  const path = target.pathname.replace(/\/$/, "")
  if (target.host === "proxy.golang.org" && path.endsWith("/@latest")) {
    return quote === undefined || /"Version"\s*:\s*"v\d/.test(quote)
  }
  if ((target.host === "api.github.com" && /^\/repos\/[^/]+\/[^/]+\/releases\/latest$/.test(path)) ||
    (target.host === "github.com" && /^\/[^/]+\/[^/]+\/releases\/latest$/.test(path)) ||
    (target.host === "registry.npmjs.org" && /^\/(?:@[^/]+\/)?[^/]+\/latest$/.test(path))) {
    return quote === undefined || /\bv?\d+\.\d+\.\d+\b/.test(quote)
  }
  return false
}

// These dates are the catalog's own records. No HTTP request or rating decision is made here.
function evidenceReview(catalog: CatalogInput[], date: string, maxAgeDays: number, limit?: number) {
  const asOf = Date.parse(date)
  const findings: Finding[] = []
  for (const { entry, key } of catalog) {
    if (entry.priority === "low") continue
    function check(field: string, value: string | null | undefined, url?: string, status?: Status) {
      const age = calendarDate(value) ? (asOf - Date.parse(value)) / DAY : null
      const reason = !value ? "missing-date" : age === null ? "invalid-date" : age < 0 ? "future-date"
        : age > maxAgeDays ? "stale" : undefined
      if (reason) findings.push({ key, field, reason, date: value ?? null, age_days: age,
        ...(url && { url }), ...(status && { status }) })
    }
    function citations(path: string, sources: Source[], status?: Status) {
      for (const [index, source] of sources.entries()) {
        const field = `${path}[${index}]`
        check(`${field}.accessed`, source.accessed, source.url, status)
        if (source.quote && movingRelease(source.url, source.quote)) {
          findings.push({ key, field: `${field}.url`, reason: "moving-release", date: null,
            age_days: null, url: source.url, ...(status && { status }) })
        }
        if (status && claimsEvidence(status) && !nonEmpty(source.quote)) {
          findings.push({ key, field: `${field}.quote`, reason: "missing-quote", date: null,
            age_days: null, url: source.url, status })
        }
      }
    }
    check("last_verified", entry.last_verified)
    if (entry.latest_known_version || entry.latest_known_version_checked || versionTarget(entry)) {
      check("latest_known_version_checked", entry.latest_known_version_checked,
        entry.latest_known_version_source ?? undefined)
    }
    function assessment(fields: Pick<VersionNote, "key_exchange" | "signatures" | "scope_sources" | "statements">, prefix = "") {
      for (const field of ["key_exchange", "signatures"] as const) {
        const { sources, status } = fields[field]
        if (!sources.length && status !== "not-applicable") {
          findings.push({ key, field: `${prefix}${field}.sources`, reason: "missing-source", date: null, age_days: null, status })
        }
        citations(`${prefix}${field}.sources`, sources, status)
      }
      citations(prefix + "scope_sources", fields.scope_sources ?? [])
      citations(prefix + "statements", fields.statements ?? [])
    }
    assessment(entry)
    entry.versions?.forEach((version, index) => {
      const prefix = `versions[${index}].`
      if (movingRelease(version.source)) {
        findings.push({ key, field: prefix + "source", reason: "moving-release", date: null,
          age_days: null, url: version.source })
      }
      assessment(version, prefix)
    })
  }
  findings.sort((a, b) => reasons.indexOf(a.reason) - reasons.indexOf(b.reason) ||
    (b.age_days ?? 0) - (a.age_days ?? 0) || compareText(a.key, b.key) || compareText(a.field, b.field))
  const counts = Object.fromEntries(reasons.map((reason) => [reason, 0]))
  for (const finding of findings) counts[finding.reason]++
  return { as_of: date, max_age_days: maxAgeDays, total: findings.length,
    affected_entries: new Set(findings.map(({ key }) => key)).size, counts, findings: findings.slice(0, limit) }
}

// Match catalog identifiers, never display names. A Go module's subdirectories retain their case.
function identity(key: string) {
  if (!key.startsWith("go/")) return normalizeKey(key)
  return key.replace(/^go\/github\.com\/[^/]+\/[^/]+/, (repository) => repository.toLowerCase())
}

const roles = ["runtime", "possible", "build", "context"] as const
type Role = typeof roles[number]

function role(edge: DirectDependency, applicability: ProductFields["applicability"] | undefined): Role {
  if (edge.relationship || applicability?.value === "not-applicable") return "context"
  if (edge.phase === "build" || applicability?.phase === "build") return "build"
  if (edge.usage !== "runtime" || edge.basis === "inferred" || edge.basis === "fingerprint-matched") return "possible"
  return "runtime"
}

function discoveryReview(catalog: CatalogInput[], limit?: number) {
  const known = new Set<string>()
  for (const { entry, key } of catalog) {
    known.add(identity(key))
    for (const alias of entry.aliases ?? []) known.add(identity(alias))
    if (entry.registry) known.add(identity(entry.registry))
    for (const version of entry.versions ?? []) if (version.registry) known.add(identity(version.registry))
    for (const row of entry.distributions ?? []) known.add(identity(distributionCoordinate(row)))
  }
  const uncovered = new Map<string, Map<string, Role>>()
  for (const { entry, key } of catalog) {
    // Inactive consumers are outside update coverage, but their identities still count as known.
    if (entry.priority === "low") continue
    for (const edge of entry.dependencies ?? []) {
      const target = identity(edge.target)
      if (known.has(target)) continue
      const consumers = uncovered.get(target) ?? new Map<string, Role>()
      const prior = consumers.get(key)
      const next = role(edge, entry.applicability)
      // Several constraints and independent sources can describe the same consumer.
      if (!prior || roles.indexOf(next) < roles.indexOf(prior)) consumers.set(key, next)
      uncovered.set(target, consumers)
    }
  }
  const candidates = [...uncovered].map(([target, consumers]) => {
    const byUsage = { runtime: 0, possible: 0, build: 0, context: 0 }
    for (const usage of consumers.values()) byUsage[usage]++
    const examples = [...consumers].sort(([a, x], [b, y]) =>
      roles.indexOf(x) - roles.indexOf(y) || compareText(a, b)).slice(0, 3).map(([key, usage]) => ({ key, usage }))
    return { target, consumers: consumers.size, by_usage: byUsage, examples }
  })
  candidates.sort((a, b) => {
    for (const usage of roles) {
      const difference = b.by_usage[usage] - a.by_usage[usage]
      if (difference) return difference
    }
    return compareText(a.target, b.target)
  })
  return { total: candidates.length, candidates: candidates.slice(0, limit) }
}

export function maintenanceReview(catalog: CatalogInput[], options: ReviewOptions) {
  const { date = new Date().toISOString().slice(0, 10), maxAgeDays = 30, limit } = options
  if (!calendarDate(date)) throw new Error("Use --date YYYY-MM-DD")
  if (!Number.isSafeInteger(maxAgeDays) || maxAgeDays < 1) throw new Error("Use --max-age-days with a positive integer")
  if (limit !== undefined && (!Number.isSafeInteger(limit) || limit < 1)) throw new Error("Use --limit with a positive integer")
  return { evidence: evidenceReview(catalog, date, maxAgeDays, limit), discovery: discoveryReview(catalog, limit),
    go_history: goHistory(catalog, limit) }
}
