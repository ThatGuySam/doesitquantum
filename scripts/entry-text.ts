import { parseDocument, stringify } from "yaml"
import { PRODUCT_KEYS } from "./product"
import { type Entry, entryProblems, isEntry, isRecord } from "./schema"

const V2_KEYS = ["headline_scope", "scopes", "scope_sources"]
export const CAPABILITIES = ["key_exchange", "signatures"] as const
const ENTRY_KEYS = [
  "id",
  "name",
  "kind",
  "priority",
  "ecosystem",
  "vendor",
  "parent",
  "uses_public_key_crypto",
  ...CAPABILITIES,
  "summary",
  "last_verified",
  "confidence",
  "responsibility",
  "responsibility_note",
  "applies_to",
  "effective",
  "how_to_check",
  "console_url",
  "docs_url",
  "docs_title",
  "check",
  "statement_hosts",
  "statements",
  "list_credits",
]
const CHECK_KEYS = ["kind", "host", "port"]
const CAPABILITY_KEYS = ["status", "since_version", "algorithm", "note", "sources", "requires", "platform_evidence", "inference"]
const SOURCE_KEYS = ["url", "title", "published", "accessed", "quote", "platforms"]
const STATEMENT_KEYS = [...SOURCE_KEYS, "publisher", "kind", "target_date"]
const STATEMENTS_HEADING = "## Official statements"

/** An entry and its source path for README and validation tools.
 * @public
 */
export interface CatalogItem {
  path: string
  entry: Entry
}

/** The catalog identity used by the README and change log.
 * @public
 */
export function entryKey(entry: Pick<Entry, "ecosystem" | "id">): string {
  return `${entry.ecosystem}/${entry.id}`
}

/** The browsable path used by contributors and the README.
 * @public
 */
export function entryFile(entry: Entry): string {
  const directory = entry.parent ? `${entry.ecosystem}/${entry.parent}` : entry.ecosystem
  return `catalog/${directory}/${entry.id}.md`
}

function select(value: unknown, keys: string[], label: string, warnings: string[]) {
  if (!isRecord(value)) return value
  return Object.fromEntries(
    Object.entries(value).filter(([key]) => {
      if (keys.includes(key)) return true
      warnings.push(`${label}${key}: unknown field, omitted from JSON`)
      return false
    }),
  )
}

/** Reads old fields for status comparisons without rechecking current quote policy.
 * @public
 */
export function parseEntryFields(text: string, { allowPendingSetup = false } = {}) {
  const warnings: string[] = []
  const frontMatter = /^---\r?\n([\s\S]*?)^---[ \t]*\r?\n/m.exec(text)
  if (!frontMatter || frontMatter.index !== 0) throw new Error("expected YAML front matter")
  const document = parseDocument(frontMatter[1] ?? "", { schema: "core", uniqueKeys: true })
  if (document.errors.length || document.warnings.length) {
    throw new Error(
      [...document.errors, ...document.warnings].map(({ message }) => message).join("\n"),
    )
  }
  const value: unknown = document.toJS({ maxAliasCount: 0 })
  if (!isRecord(value) || (value.schema_version !== 1 && value.schema_version !== 2 && value.schema_version !== 3)) {
    throw new Error("schema_version: expected 1, 2 or 3")
  }
  const { schema_version: version, ...fields } = value
  if (version === 2 && (value.scopes === undefined || value.headline_scope === undefined)) {
    throw new Error("schema_version 2 requires scopes and headline_scope")
  }
  if (version === 1 && V2_KEYS.some((key) => Object.hasOwn(fields, key))) {
    throw new Error("schema_version 2 is required for scope fields")
  }
  const canonical = select(
    version === 3 ? value : fields,
    [...ENTRY_KEYS, ...V2_KEYS, ...(version === 3 ? ["schema_version", ...PRODUCT_KEYS] : [])], "", warnings,
  )
  if (!isRecord(canonical)) throw new Error("front matter must be an object")
  for (const field of CAPABILITIES) {
    const capability = select(canonical[field], CAPABILITY_KEYS, `${field}.`, warnings)
    if (isRecord(capability) && Array.isArray(capability.sources)) {
      capability.sources = capability.sources.map((source: unknown, index) =>
        select(source, version >= 2 ? [...SOURCE_KEYS, "id"] : SOURCE_KEYS, `${field}.sources[${index}].`, warnings),
      )
    }
    canonical[field] = capability
  }
  if (Array.isArray(canonical.check)) {
    canonical.check = canonical.check.map((endpoint: unknown, index) =>
      select(endpoint, CHECK_KEYS, `check[${index}].`, warnings),
    )
  }
  if (Array.isArray(canonical.statements)) {
    canonical.statements = canonical.statements.map((statement: unknown, index) =>
      select(statement, STATEMENT_KEYS, `statements[${index}].`, warnings),
    )
  }
  const options = { allowPendingSetup }
  if (!isEntry(canonical, options)) throw new Error(entryProblems(canonical, options).join("\n"))
  return { entry: canonical, warnings }
}

export function renderListCredit(credit: NonNullable<Entry["list_credits"]>[string]): string {
  const plain = (value: string) =>
    value
      .trim()
      .replace(/\s+/g, " ")
      .replace(/[!"#&'()*+<>[\]_\x60\\|~]/g, (char) => `&#${char.charCodeAt(0)};`)
  const link = (label: string, url: string) =>
    `[${plain(label)}](<${new URL(url).href.replaceAll("&", "&amp;")}>)`
  return [
    link(credit.name, credit.record_url ?? credit.url),
    link(`Snapshot ${credit.snapshot.date}`, credit.snapshot.url),
    link(credit.license, credit.license_url),
    link("Publisher terms", credit.terms_url),
    plain(credit.notice),
    plain(credit.record.normalization),
  ].join(" · ")
}

export function renderListCredits(credits: NonNullable<Entry["list_credits"]>): string {
  const lines = Object.values(credits).map((credit) => `- ${renderListCredit(credit)}`)
  return ["## List credits", "", ...lines].join("\n")
}

/** Renders the official report links that appear directly on GitHub. */
export function renderStatements(statements: NonNullable<Entry["statements"]>): string {
  const lines = statements.map(({ title, url, published, accessed, target_date }) => {
    const label = title.trim().replace(/\s+/g, " ")
      .replace(/[!"#&'()*+<>[\]_\x60\\|]/g, (char) => `&#${char.charCodeAt(0)};`)
    const href = new URL(url).href.replaceAll("&", "&amp;")
    const date = published ?? `read ${accessed}`
    const target = target_date ? ` · Target ${target_date}` : ""
    return `- [${label}](<${href}>) · ${date}${target}`
  })
  return [STATEMENTS_HEADING, "", ...lines].join("\n")
}

/** Renders one entry with the same Markdown sections checked by the catalog loader. */
export function generatedEntrySections(entry: Entry): string {
  const credits = entry.list_credits ? `\n\n${renderListCredits(entry.list_credits)}` : ""
  const statements = entry.statements?.length ? `\n\n${renderStatements(entry.statements)}` : ""
  return credits + statements
}

/** Preserve pasted code exactly without emitting indented tabs or trailing spaces in YAML. */
export function stringifyFrontMatter(value: unknown): string {
  const options = { aliasDuplicateObjects: false, lineWidth: 0 }
  const text = stringify(value, options)
  return /^ +\t|[ \t]+$/m.test(text)
    ? stringify(value, { ...options, blockQuote: false, doubleQuotedAsJSON: true })
    : text
}

export function renderEntry(entry: Entry, body = entry.summary): string {
  const yaml = stringifyFrontMatter(entry)
  return `---\n${yaml}---\n\n${body.trimEnd()}${generatedEntrySections(entry)}\n`
}
