import { createHash } from "node:crypto"
import { lstatSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { applyDependencyAssessments } from "./dependencies"
import { requirementProblems } from "./assessment"
import { CAPABILITIES, type CatalogItem, entryFile, entryKey, parseEntryFields, renderListCredits, renderStatements } from "./entry-text"
import { legacyQuoteClaims } from "./quote-baseline"
import { claimsEvidence, greenEvidenceProblems, type Entry, isRecord } from "./schema"

export { type CatalogItem, entryFile, entryKey, parseEntryFields, renderEntry, renderListCredit, renderListCredits, renderStatements } from "./entry-text"

const MAX_ENTRY_BYTES = 256 * 1024

function readEntryText(path: string): string {
  const stat = lstatSync(path)
  if (!stat.isFile()) throw new Error("entry must be a regular file")
  if (stat.size > MAX_ENTRY_BYTES) throw new Error("entry exceeds 256 KiB")
  return readFileSync(path, "utf8")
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

/** Validates one document, including its evidence requirements.
 * @public
 */
export function parseEntry(text: string, { strictQuotes = false, reportGreenEvidence = false, allowPendingSetup = false } = {}) {
  const { entry, warnings } = parseEntryFields(text, { allowPendingSetup })
  const problems: string[] = []
  checkQuotes(entry, strictQuotes, warnings, problems)
  const green = greenEvidenceProblems(entry)
  if (reportGreenEvidence) warnings.push(...green)
  else problems.push(...green)
  for (const field of CAPABILITIES) {
    const capability = entry[field]
    if (capability.status === "pq-opt-in" && !capability.requires?.length) {
      warnings.push(`${field}.requires: describe the setup needed to use this capability`)
    }
  }
  if (problems.length > 0) throw new Error(problems.join("\n"))
  return { entry, warnings }
}

export function parseCatalogItem(path: string, text: string, options = {}) {
  const result = parseEntry(text, options)
  const problems: string[] = []
  const body = text.replace(/\r\n/g, "\n").trimEnd()
  // A matching suffix alone also accepts a stale or duplicated generated block.
  const prose = body.replace(/^---\n[\s\S]*?^---[ \t]*\n/m, "")
  for (const title of ["Official statements", "List credits"]) {
    const headings = prose.split("\n").filter((line) => line.trim() === `## ${title}`)
    if (headings.length > 1) problems.push(`duplicate ${title} section`)
  }
  const statements = result.entry.statements?.length
    ? `\n\n${renderStatements(result.entry.statements)}`
    : ""
  if (statements && !body.endsWith(statements)) {
    problems.push("update the Official statements section to match the front matter")
  }
  if (result.entry.list_credits && !body.endsWith(`\n\n${renderListCredits(result.entry.list_credits)}${statements}`)) {
    problems.push("update the List credits section to match the front matter")
  }
  const expected = entryFile(result.entry)
  if (path !== expected) problems.push(`expected path ${expected}`)
  return { ...result, problems }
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
  const routes = new Set([...byKey.keys()].map(key => key.toLowerCase()))
  for (const { entry, path } of items) {
    for (const alias of entry.aliases ?? []) {
      const folded = alias.toLowerCase()
      if (routes.has(folded)) problems.push(`${path}: alias collides with another route: ${alias}`)
      routes.add(folded)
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

export function loadMarkdownCatalog(dir: string, { allowPendingSetupFor, ...options }:
  NonNullable<Parameters<typeof parseEntry>[1]> & { allowPendingSetupFor?: ReadonlySet<string> } = {}) {
  const items: (CatalogItem & { text: string })[] = []
  const problems: string[] = []
  const warnings: string[] = []
  if (!lstatSync(join(dir, "catalog")).isDirectory()) throw new Error("catalog must be a directory")
  const files = markdownFiles(dir)
  if (files.length === 0) problems.push("catalog: expected at least one entry")
  for (const path of files) {
    try {
      const text = readEntryText(join(dir, path))
      const result = parseCatalogItem(path, text, { ...options, allowPendingSetup: allowPendingSetupFor?.has(path) ?? options.allowPendingSetup })
      problems.push(...result.problems.map((problem) => `${path}: ${problem}`))
      items.push({ path, entry: result.entry, text })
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
