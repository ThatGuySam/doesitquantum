import { createHash } from "node:crypto"
import { lstatSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { parseDocument } from "yaml"
import { applyDependencyAssessments } from "./dependencies"
import { requirementProblems } from "./assessment"
import { PRODUCT_KEYS } from "./product"
import { legacyQuoteClaims } from "./quote-baseline"
import { claimsEvidence, type Entry, entryProblems, isEntry, isRecord } from "./schema"

const V2_KEYS = ["headline_scope", "scopes", "scope_sources"]
const CAPABILITIES = ["key_exchange", "signatures"] as const
const ENTRY_KEYS = [
  "id",
  "name",
  "kind",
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
const CAPABILITY_KEYS = ["status", "since_version", "algorithm", "note", "sources"]
const SOURCE_KEYS = ["url", "title", "published", "accessed", "quote"]
const STATEMENT_KEYS = [...SOURCE_KEYS, "publisher", "kind", "target_date"]
const STATEMENTS_HEADING = "## Official statements"
const MAX_ENTRY_BYTES = 256 * 1024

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

function readEntryText(path: string): string {
  const stat = lstatSync(path)
  if (!stat.isFile()) throw new Error("entry must be a regular file")
  if (stat.size > MAX_ENTRY_BYTES) throw new Error("entry exceeds 256 KiB")
  return readFileSync(path, "utf8")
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

function claimFingerprint(entry: Entry, field: (typeof CAPABILITIES)[number]): string {
  const capability = entry[field]
  // Sort object keys so YAML formatting and key order do not change the fingerprint.
  return createHash("sha256")
    .update(
      JSON.stringify(
        [
          entryKey(entry),
          entry.name,
          entry.kind,
          entry.vendor,
          entry.parent,
          entry.summary,
          field,
          { ...capability, sources: capability.sources.map(({ id: _id, ...source }) => source) },
        ],
        (_key, value: unknown) =>
          isRecord(value)
            ? Object.fromEntries(
                Object.keys(value)
                  .toSorted()
                  .map((key) => [key, value[key]]),
              )
            : value,
      ),
    )
    .digest("hex")
}

function checkQuotes(entry: Entry, strictQuotes: boolean, warnings: string[], problems: string[]) {
  for (const field of CAPABILITIES) {
    const capability = entry[field]
    if (!claimsEvidence(capability.status)) continue
    const missing = capability.sources.flatMap((source, index) =>
      source.quote?.trim() ? [] : [`${field}.sources[${index}].quote: exact quote required`],
    )
    if (missing.length === 0) continue
    const fingerprint = claimFingerprint(entry, field)
    if (!strictQuotes && legacyQuoteClaims.has(fingerprint)) {
      warnings.push(...missing.map((problem) => `${problem} (inherited quote gap)`))
    } else {
      problems.push(...missing)
    }
  }
}

/** Reads old fields for status comparisons without rechecking current quote policy.
 * @public
 */
export function parseEntryFields(text: string) {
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
  if (!isEntry(canonical)) throw new Error(entryProblems(canonical).join("\n"))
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

/** Validates one document, including its evidence requirements.
 * @public
 */
export function parseEntry(text: string, { strictQuotes = false } = {}) {
  const { entry, warnings } = parseEntryFields(text)
  const problems: string[] = []
  checkQuotes(entry, strictQuotes, warnings, problems)
  if (problems.length > 0) throw new Error(problems.join("\n"))
  return { entry, warnings }
}

function markdownFiles(dir: string, relative = "catalog"): string[] {
  return readdirSync(join(dir, relative), { withFileTypes: true })
    .toSorted((a, b) => a.name.localeCompare(b.name))
    .flatMap((file) => {
      const path = `${relative}/${file.name}`
      if (file.isDirectory()) return markdownFiles(dir, path)
      if (!file.isFile() || !file.name.endsWith(".md"))
        throw new Error(`${path}: expected Markdown`)
      return [path]
    })
}

/** Checks catalog identity and parent references across a set of entries.
 * @public
 */
export function validateRelationships(items: CatalogItem[]): string[] {
  const problems: string[] = []
  const byKey = new Map<string, CatalogItem>()
  const byFoldedPath = new Map<string, string>()
  const byId = Map.groupBy(items, ({ entry }) => entry.id)
  for (const item of items) {
    const key = entryKey(item.entry)
    const earlier = byKey.get(key)
    if (earlier) problems.push(`${item.path}: duplicate entry ${key} also in ${earlier.path}`)
    else byKey.set(key, item)
    const relativePath = entryFile(item.entry)
    const foldedPath = relativePath.toLowerCase()
    const caseMatch = byFoldedPath.get(foldedPath)
    if (caseMatch && caseMatch !== relativePath) {
      problems.push(`${item.path}: catalog path differs only by case from ${caseMatch}`)
    } else {
      byFoldedPath.set(foldedPath, relativePath)
    }
  }
  const aliases = new Set<string>()
  for (const { entry, path } of items) {
    for (const alias of entry.aliases ?? []) {
      if (byKey.has(alias) || aliases.has(alias)) problems.push(`${path}: alias collides with another route: ${alias}`)
      aliases.add(alias)
    }
    const seen = new Set([entryKey(entry)])
    let current = entry
    while (current.parent !== null) {
      const candidates = byId.get(current.parent) ?? []
      const parent =
        byKey.get(`${current.ecosystem}/${current.parent}`) ??
        (candidates.length === 1 ? candidates[0] : undefined)
      if (!parent) {
        const reason = candidates.length > 1 ? "ambiguous parent" : "missing parent"
        problems.push(`${path}: ${reason} ${current.parent}`)
        break
      }
      const key = entryKey(parent.entry)
      if (seen.has(key)) {
        problems.push(`${path}: parent cycle through ${key}`)
        break
      }
      seen.add(key)
      current = parent.entry
    }
  }
  return [...problems, ...requirementProblems(items.map(({ entry }) => entry))]
}

export function loadMarkdownCatalog(dir: string, options = {}) {
  const items: CatalogItem[] = []
  const problems: string[] = []
  const warnings: string[] = []
  if (!lstatSync(join(dir, "catalog")).isDirectory()) throw new Error("catalog must be a directory")
  const files = markdownFiles(dir)
  if (files.length === 0) problems.push("catalog: expected at least one entry")
  for (const path of files) {
    try {
      const text = readEntryText(join(dir, path))
      const result = parseEntry(text, options)
      const body = text.replace(/\r\n/g, "\n").trimEnd()
      const statements = result.entry.statements?.length
        ? `\n\n${renderStatements(result.entry.statements)}`
        : ""
      if (statements && !body.endsWith(statements)) {
        problems.push(`${path}: update the Official statements section to match the front matter`)
      }
      if (
        result.entry.list_credits &&
        !body.endsWith(`\n\n${renderListCredits(result.entry.list_credits)}${statements}`)
      ) {
        problems.push(`${path}: update the List credits section to match the front matter`)
      }
      const expected = entryFile(result.entry)
      if (path !== expected) problems.push(`${path}: expected path ${expected}`)
      items.push({ path, entry: result.entry })
      warnings.push(...result.warnings.map((warning) => `${path}: ${warning}`))
    } catch (error) {
      problems.push(`${path}: ${String(error)}`)
    }
  }
  problems.push(...validateRelationships(items))
  if (!problems.length) applyDependencyAssessments(items.map(({ entry }) => entry))
  const sorted = items.toSorted(
    (a, b) => a.entry.name.localeCompare(b.entry.name) || a.path.localeCompare(b.path),
  )
  return { items: sorted, problems, warnings }
}
