import { isRecord, isSetupRequirement, nonEmpty, type Entry, type SetupRequirement } from "../../../../scripts/schema"
import { machineDevToolClassification, reclassifyDevTool } from "./classify"
import type { Evidence, RevokeChange, SetChange } from "./types"

const DAY = 86_400_000

function separated(evidence: Evidence[], days: number): [Evidence, Evidence] | null {
  const sorted = evidence.toSorted((a, b) => Date.parse(a.retrieved_at) - Date.parse(b.retrieved_at))
  const first = sorted[0]
  const last = sorted.at(-1)
  if (!first || !last || Date.parse(last.retrieved_at) - Date.parse(first.retrieved_at) < days * DAY) return null
  return [first, last]
}

interface Decision {
  status: "pq-opt-in" | "needs-info" | "not-pq"
  requires?: SetupRequirement[]
  source?: { url: string; quote: string; title: string }
  note?: string
}

function tableDecision(change: RevokeChange, signals: unknown): Decision {
  const { flag, capability, key } = change
  const candidates = Array.isArray(signals) ? signals.filter((source) => isRecord(source) && source.id === flag.signal) : []
  const signal: unknown = candidates.length === 1 ? candidates[0] : undefined
  if (change.method !== `signals:${flag.signal}` || flag.kind !== "vendor-table-contradicts" ||
    !isRecord(signal) || signal.authority !== "first-party" ||
    signal.kind !== "html" || !isRecord(signal.extract) || signal.extract.type !== "table-row" ||
    signal.capability !== capability || !Array.isArray(signal.entries) ||
    !signal.entries.some((target) => target === key || (isRecord(target) && target.key === key && target.review_only !== true)) ||
    !isRecord(signal.status_map) || !Object.hasOwn(signal.status_map, flag.observed)) {
    throw new Error("Revocation needs a registered first-party table for this capability")
  }
  const mapped = signal.status_map[flag.observed]
  if (!isRecord(mapped) || (mapped.status !== "pq-opt-in" && mapped.status !== "not-pq" && mapped.status !== "needs-info") ||
    (mapped.requires !== undefined && (!Array.isArray(mapped.requires) || !mapped.requires.every(isSetupRequirement)))) {
    throw new Error("The table value does not map to a permitted lower status")
  }
  const proof = separated(change.evidence.filter((receipt) => receipt.url === signal.url &&
    receipt.http_status === 200 && receipt.sha256 && receipt.matches === 1 && receipt.value === flag.observed), 1)
  if (!proof) throw new Error("Revocation needs the same unique table value on two HTTP 200 runs at least 24 hours apart")
  return { status: mapped.status, requires: mapped.requires,
    source: { url: proof[1].url, title: nonEmpty(signal.title) ? signal.title : flag.signal, quote: flag.observed } }
}

function firstPartySource(entry: Entry, url: string): boolean {
  const target = new URL(url)
  if (entry.statement_hosts?.includes(target.hostname)) return true
  return [entry.upstream_url, entry.docs_url].some((url) => {
    if (!url) return false
    const source = new URL(url)
    if (source.origin !== target.origin) return false
    if (target.hostname !== "github.com" && target.hostname !== "raw.githubusercontent.com") return true
    return source.pathname.split("/").slice(0, 3).join("/").toLowerCase() ===
      target.pathname.split("/").slice(0, 3).join("/").toLowerCase()
  })
}

function missingEvidence(change: RevokeChange, entry: Entry): Decision {
  const sources = entry[change.capability].sources
  if (change.method !== "quotes:evidence-gone" || change.flag.kind !== "quote-missing" ||
    !sources.length || !sources.every(({ url }) => firstPartySource(entry, url))) {
    throw new Error("Revocation needs missing quotes from known first-party sources")
  }
  const dates: string[] = []
  for (const source of sources) {
    const proof = separated(change.evidence.filter((receipt) => receipt.url === source.url &&
      receipt.http_status === 200 && receipt.sha256 && nonEmpty(source.quote) &&
      receipt.quote_missing?.quote === source.quote && receipt.quote_missing.html === true &&
      receipt.quote_missing.markdown === true), 7)
    if (!proof) throw new Error("Revocation needs every cited quote missing from both variants on two HTTP 200 runs at least seven days apart")
    dates.push(...proof.map(({ retrieved_at }) => retrieved_at.slice(0, 10)))
  }
  dates.sort()
  return { status: "needs-info", note: `The cited evidence is no longer on the vendor page (checked ${dates[0]} and ${dates.at(-1)}).` }
}

function devToolRevocation(change: RevokeChange, entry: Entry, date: string, applicable: ReadonlySet<string>): SetChange | null {
  const { key, path, flag, capability, evidence, method } = change
  if (entry.applicability?.value !== "not-applicable") return null
  if (capability !== "key_exchange" || method !== "classifier:dev-tool-network" ||
    flag.kind !== "classification-changed" || flag.signal !== "dev-tool-network" ||
    flag.entry_status !== "not-applicable" || !machineDevToolClassification(entry) ||
    !reclassifyDevTool(entry, applicable) || entry.key_exchange.status !== "not-applicable" ||
    entry.signatures.status !== "not-applicable" ||
    !evidence.some(({ url }) => [entry.docs_url, entry.description_source, entry.latest_known_version_source].includes(url))) {
    throw new Error("Dev-tool revocation needs a previously machine-classified developer tool with matching catalog evidence")
  }
  const summary = `Changed automatically on ${date} by rule dev-tool-network: ${flag.summary}`
  const unknown = { status: "unknown", since_version: null, algorithm: null, note: summary, sources: [] }
  return {
    op: "set", key, path, method: "agent:apply verified developer tool policy", evidence,
    fields: { key_exchange: unknown, signatures: unknown, status_changed: date, uses_public_key_crypto: "indirect",
      applicability: { value: "applicable", reason_code: "unreviewed", reason: "Developer tool network use requires review." } },
    changelog: { type: "status", capability, from: "not-applicable", to: "unknown", summary },
  }
}

export function revocation(change: RevokeChange, entry: Entry, date: string, signals: unknown,
  applicable: ReadonlySet<string> = new Set()): SetChange | null {
  if (change.method.startsWith("observe:")) throw new Error("TLS observations cannot revoke a catalog status")
  if (change.rule === "dev-tool-network") return devToolRevocation(change, entry, date, applicable)
  const { key, path, flag, capability, rule, evidence } = change
  const before = entry[capability]
  if (before.status !== "pq-default") return null
  if (flag.entry_status !== before.status) throw new Error("The flag does not match the entry's current status")
  let decision: Decision
  if (rule === "requires-declared") {
    if (flag.kind !== "setup-required" || !before.requires?.length) throw new Error("The green capability has no declared setup requirements")
    decision = { status: "pq-opt-in", requires: before.requires }
  } else if (rule === "first-party-table") {
    decision = tableDecision(change, signals)
  } else {
    decision = missingEvidence(change, entry)
  }
  const { status, requires, source, note } = decision
  const sources = [...before.sources]
  if (source && !sources.some((old) => old.url === source.url && old.quote === source.quote)) {
    sources.push({ ...source, published: null, accessed: date })
  }
  const summary = `Changed automatically on ${date} by rule ${rule}: ${note ?? flag.summary}`
  const { requires: _priorRequires, ...rest } = before
  return {
    op: "set", key, path, method: "agent:apply verified revocation rule", evidence,
    fields: {
      [capability]: { ...rest, status, note: [before.note, summary].filter(Boolean).join(" "), sources,
        ...(requires?.length ? { requires } : {}) },
      status_changed: date,
    },
    changelog: { type: "status", capability, from: before.status, to: status, summary },
  }
}
