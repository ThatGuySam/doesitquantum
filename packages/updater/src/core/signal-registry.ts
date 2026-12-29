import { catalogKey } from "../../../../scripts/product"
import { httpsUrl, isRecord, isSetupRequirementFor, nonEmpty, type SetupRequirement } from "../../../../scripts/schema"

const KINDS = ["feed", "json", "graphql", "html", "markdown", "status-code", "github-releases", "git-branch"] as const
const EXTRACTORS = ["jsonpath", "regex", "table-row", "feed-keywords", "status"] as const
const EXTRACTOR_FOR = {
  feed: "feed-keywords", json: "jsonpath", graphql: "jsonpath", html: "regex", markdown: "regex",
  "status-code": "status", "github-releases": "feed-keywords", "git-branch": "jsonpath",
} as const

export type SignalTarget = string | { key: string; row?: string; contains?: string; review_only?: boolean }
export interface Signal {
  id: string
  title?: string
  url: string
  kind: (typeof KINDS)[number]
  method?: "POST"
  body?: Record<string, unknown>
  extract: { type: (typeof EXTRACTORS)[number]; expr: string }
  entries: SignalTarget[]
  capability: "key_exchange" | "signatures"
  authority: "first-party" | "third-party"
  status_map?: Record<string, { status: "pq-opt-in" | "needs-info" | "not-pq"; requires?: SetupRequirement[] }>
  cadence_days: number
  keywords?: string[]
}

export function signalKey(target: SignalTarget): string {
  return typeof target === "string" ? target : target.key
}

export function validSetupRequirements(capability: Signal["capability"], value: unknown): value is SetupRequirement[] {
  return Array.isArray(value) && new Set(value).size === value.length &&
    [...value].every((label) => isSetupRequirementFor(capability, label))
}

export function validMappedStatus(capability: Signal["capability"], value: unknown):
  value is NonNullable<Signal["status_map"]>[string] {
  return isRecord(value) && (value.status === "pq-opt-in" || value.status === "needs-info" || value.status === "not-pq") &&
    (value.requires === undefined || (validSetupRequirements(capability, value.requires) &&
      (!value.requires.length || value.status === "pq-opt-in")))
}

export function validStatusMap(capability: Signal["capability"], map: unknown): boolean {
  return isRecord(map) && Object.entries(map).every(([label, mapping]) =>
    nonEmpty(label) && validMappedStatus(capability, mapping))
}

function isTarget(value: unknown, table: boolean): value is SignalTarget {
  if (typeof value === "string") return !table && catalogKey(value)
  return isRecord(value) && catalogKey(value.key) &&
    (table ? nonEmpty(value.row) : value.row === undefined) &&
    (value.contains === undefined || nonEmpty(value.contains)) &&
    (value.review_only === undefined || typeof value.review_only === "boolean")
}

function isSignal(value: unknown): value is Signal {
  if (!isRecord(value) || !nonEmpty(value.id) || !/^[a-z0-9][a-z0-9.-]*$/.test(value.id) ||
    !httpsUrl(value.url) || !KINDS.some((kind) => value.kind === kind) ||
    (value.title !== undefined && !nonEmpty(value.title)) ||
    (value.authority !== "first-party" && value.authority !== "third-party") ||
    (value.capability !== "key_exchange" && value.capability !== "signatures") ||
    typeof value.cadence_days !== "number" || !Number.isSafeInteger(value.cadence_days) || value.cadence_days < 1 ||
    !isRecord(value.extract) || typeof value.extract.expr !== "string") return false
  const kind = value.kind as Signal["kind"]
  const url = new URL(value.url as string)
  if (url.port || url.hash || url.href !== value.url) return false
  const table = kind === "html" && value.extract.type === "table-row"
  if ((!table && value.extract.type !== EXTRACTOR_FOR[kind]) ||
    !Array.isArray(value.entries) || !value.entries.length || !value.entries.every((entry) => isTarget(entry, table)) ||
    new Set(value.entries.map(signalKey)).size !== value.entries.length ||
    (value.keywords !== undefined && (!Array.isArray(value.keywords) || !value.keywords.length || !value.keywords.every(nonEmpty)))) return false
  if (kind === "graphql" ? value.method !== "POST" || !isRecord(value.body) || !nonEmpty(value.body.query)
    : value.method !== undefined || value.body !== undefined) return false
  if (table && !/^\d+$/.test(value.extract.expr)) return false
  const map = value.status_map
  return map === undefined || (table && value.authority === "first-party" && validStatusMap(value.capability, map))
}

export function parseSignals(text: string): Signal[] {
  const value: unknown = JSON.parse(text)
  if (!Array.isArray(value) || !value.every(isSignal) ||
    value.some((signal, index) => index > 0 && value[index - 1].id >= signal.id)) {
    throw new Error("signals.json must contain valid, uniquely sorted signals")
  }
  return value
}
