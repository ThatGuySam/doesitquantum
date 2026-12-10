import { renderEntry } from "../../../../scripts/entry-text"
import { isEntry, type Entry } from "../../../../scripts/schema"
import { compareText } from "./types"

const ENTRY_ORDER = [
  "schema_version", "description", "description_source", "latest_known_version",
  "latest_known_version_source", "latest_known_version_checked", "status_changed", "applicability",
  "aliases", "registry", "id", "name", "kind", "ecosystem", "vendor", "parent", "uses_public_key_crypto",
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
