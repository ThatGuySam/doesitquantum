import type { TlsObservation } from "./observations"
import type { CatalogItem } from "../../../../scripts/entry-text"
import type { FlagDetails, FlagRecord } from "../../../../scripts/flags"
import type { Entry, Status } from "../../../../scripts/schema"

export interface CatalogInput extends CatalogItem {
  key: string
  text: string
}

export interface Evidence {
  url: string
  retrieved_at: string
  sha256?: string
  http_status?: number
  value?: string
  matches?: number
  quote_missing?: { quote: string; html: true; markdown: true }
}

export type ChangelogNote =
  | { type: "added" | "corrected"; summary: string }
  | { type: "status"; summary: string; capability: "key_exchange" | "signatures"; from: Status; to: Status }

export interface RemoveEntryChange extends ChangeBase {
  op: "remove-entry"
  expect: { key: string }
  reason: string
}

interface ChangeBase {
  key: string
  path: string
  method: string
  evidence: Evidence[]
}

export interface SetChange extends ChangeBase {
  op: "set"
  expect?: Record<string, unknown> | null
  fields: Record<string, unknown>
  body?: string
  changelog?: ChangelogNote | null
}

export interface AddEntryChange extends ChangeBase {
  op: "add-entry"
  entry: Entry
  body?: string | null
  changelog: ChangelogNote & { type: "added" }
}

export interface WriteFileChange extends ChangeBase {
  op: "write-file"
  content: string
}

export type FlagChange = (ChangeBase & { op: "flag"; capability: FlagRecord["capability"] }) & (
  { flag: FlagDetails; state?: "open" } |
  { id: string; state: "resolved" | "dismissed"; reason: string }
)

export const REVOKE_RULES = ["first-party-table", "requires-declared", "evidence-gone", "dev-tool-network"] as const
export type RevokeRule = (typeof REVOKE_RULES)[number]

export interface RevokeChange extends ChangeBase {
  op: "revoke"
  capability: FlagRecord["capability"]
  rule: RevokeRule
  flag: FlagDetails
}

export interface AppendObservationsChange extends ChangeBase {
  op: "append-observations"
  observations: TlsObservation[]
}

export type Change = AppendObservationsChange | SetChange | AddEntryChange | RemoveEntryChange | WriteFileChange | FlagChange | RevokeChange

export interface SourceError {
  kind?: "body-limit"
  host: string
  url: string
  status: number | null
  message: string
}

export interface RunInput<Options = object> {
  catalog: CatalogInput[]
  date: string
  limit?: number
  cursor?: string
  options?: Options
}

export interface RunDeps {
  githubToken?: string
  fetch: (input: string | URL | Request, init?: RequestInit) => Promise<Response>
  now?: () => number
  wait?: (ms: number) => Promise<void>
  log?: (event: object) => void
  /** Base HTTP timeout in milliseconds. Defaults to 15 seconds. */
  timeoutMs?: number
}

export interface RunResult {
  changes: Change[]
  skipped: { key: string; reason: string; code?: "apple-lookup-unresolved" }[]
  errors: SourceError[]
  cursor: string | null
  sources_succeeded: number
}

export function compareText(left: string, right: string): number {
  return left < right ? -1 : left > right ? 1 : 0
}

export function encodeChanges(changes: Change[]): string {
  return changes.toSorted((a, b) => compareText(a.path, b.path) || compareText(a.op, b.op) ||
    compareText(a.op === "set" ? Object.keys(a.fields).sort().join(" ") : "",
      b.op === "set" ? Object.keys(b.fields).sort().join(" ") : ""))
    .map((change) => `${JSON.stringify(change)}\n`).join("")
}
