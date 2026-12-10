import { renderEntry } from "../../../../scripts/entry-text"
import { isEntry, type Capability, type Entry } from "../../../../scripts/schema"
import { compareText } from "./types"

const ENTRY_ORDER = [
  "schema_version", "description", "description_source", "latest_known_version",
  "latest_known_version_source", "latest_known_version_checked", "status_changed", "applicability",
  "aliases", "registry", "distributions", "id", "name", "kind", "priority", "ecosystem", "vendor", "parent", "uses_public_key_crypto",
  "key_exchange", "signatures", "summary", "last_verified", "confidence", "upstream_url",
  "headline_scope", "scope_sources", "scopes", "versions", "dependencies",
] as const satisfies readonly (keyof Entry)[]

export function renderNewEntry(entry: Entry, body?: string | null): string {
  // Insertion order in this mapping drives YAML output for every producer.
  const keys = new Set<string>([...ENTRY_ORDER, ...Object.keys(entry).sort(compareText)])
  const fields = new Map(Object.entries(entry))
  const ordered = Object.fromEntries([...keys].flatMap((key) => fields.has(key) ? [[key, fields.get(key)]] : []))
  if (!isEntry(ordered)) throw new Error("Expected valid front matter")
  return renderEntry(ordered, body ?? undefined)
}

export function packageEntry(fields: Pick<Entry, "id" | "name" | "ecosystem" | "description" | "description_source" |
  "latest_known_version" | "latest_known_version_source" | "upstream_url" | "dependencies"> & {
  date: string
  applicability: NonNullable<Entry["applicability"]>
  uses_public_key_crypto: Entry["uses_public_key_crypto"]
}): Entry {
  const { date, ...metadata } = fields
  const status = metadata.applicability.value === "not-applicable" ? "not-applicable" : "unknown"
  const capability: Capability = { status, since_version: null, algorithm: null, note: "", sources: [] }
  return {
    ...metadata, schema_version: 3, kind: "package", vendor: null, parent: null,
    registry: `${metadata.ecosystem}/${metadata.id}`, aliases: [], latest_known_version_checked: date,
    status_changed: date, last_verified: date, confidence: "unverified",
    summary: "Classified automatically from registry metadata.",
    key_exchange: capability, signatures: capability,
  }
}
