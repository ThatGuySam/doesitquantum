import { lstatSync, mkdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { duplicateProblems } from "../../../scripts/duplicates"
import { entryKey, loadMarkdownCatalog, parseCatalogItem, validateRelationships } from "../../../scripts/markdown"
import { calendarDate, type Entry } from "../../../scripts/schema"
import { appendChangelog, changelogLine } from "./core/changelog"
import { entryIdentities } from "./core/map"
import { applyChange, isAgent, readChange } from "./core/patch"
import type { CatalogInput, Change } from "./core/types"

export function readCatalog(root: string): CatalogInput[] {
  const { items, problems } = loadMarkdownCatalog(root)
  const errors = [...problems, ...duplicateProblems(root, items)]
  if (errors.length) throw new Error(errors.join("\n"))
  return items.map((item) => ({ ...item, key: entryKey(item.entry), text: readFileSync(join(root, item.path), "utf8") }))
}

type ReportLine = { line: number; path: string; status: "applied" | "skipped"; reason?: string; review?: true }
type Staged = { before: string | undefined; text: string }
type Plan = {
  items: Map<string, CatalogInput>
  files: Map<string, Staged>
  log: ReturnType<typeof changelogLine>[]
  identities: Set<string>
}

function catalogProblems(root: string, items: Iterable<CatalogInput>) {
  const entries = [...items]
  return [...validateRelationships(entries), ...duplicateProblems(root, entries)]
}

function message(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

function readTarget(root: string, path: string): string | undefined {
  const segments = path.split("/")
  if (!["catalog", "lists", "changelog.jsonl"].includes(segments[0] ?? "") ||
    !segments.every((segment) => /^[a-z0-9@][a-z0-9@._-]*$/i.test(segment) && !segment.endsWith("."))) {
    throw new Error(`Invalid updater path: ${path}`)
  }
  let fullPath = root
  for (const [index, segment] of segments.entries()) {
    fullPath = join(fullPath, segment)
    const stat = lstatSync(fullPath, { throwIfNoEntry: false })
    if (!stat) return undefined
    if (index < segments.length - 1) {
      if (!stat.isDirectory()) throw new Error(`Expected a directory at ${fullPath}`)
    } else if (!stat.isFile()) throw new Error(`Expected a regular file at ${fullPath}`)
  }
  return readFileSync(fullPath, "utf8")
}

function writeTarget(root: string, path: string, text: string) {
  const target = join(root, path)
  mkdirSync(dirname(target), { recursive: true })
  const staged = join(dirname(target), `.diq-${crypto.randomUUID()}.tmp`)
  try {
    const previousMode = lstatSync(target, { throwIfNoEntry: false })?.mode
    writeFileSync(staged, text, { flag: "wx", mode: previousMode })
    renameSync(staged, target)
  } finally {
    if (lstatSync(staged, { throwIfNoEntry: false })) unlinkSync(staged)
  }
}

function commitFiles(root: string, files: Map<string, Staged>) {
  const written: [string, Staged][] = []
  try {
    for (const [path, file] of files) {
      if (readTarget(root, path) !== file.before) throw new Error(`File changed while applying: ${path}`)
      writeTarget(root, path, file.text)
      written.push([path, file])
    }
  } catch (error) {
    const rollbackErrors: string[] = []
    for (const [path, { before, text }] of written.reverse()) {
      try {
        if (readTarget(root, path) !== text) throw new Error(`File changed before rollback: ${path}`)
        if (before === undefined) unlinkSync(join(root, path))
        else writeTarget(root, path, before)
      } catch (rollbackError) {
        rollbackErrors.push(message(rollbackError))
      }
    }
    throw new Error([message(error), ...rollbackErrors].join("\n"))
  }
}

function applyOne(root: string, date: string, plan: Plan, change: Change, validateCatalog: boolean): string | null {
  const { path } = change
  const staged = plan.files.get(path)
  const before = staged ? staged.before : readTarget(root, path)
  const previous = plan.items.get(path)
  if (change.op === "set" && !previous) throw new Error("Path is not a catalog entry")
  if (change.op === "add-entry" && entryIdentities(change.entry).some((identity) => plan.identities.has(identity))) {
    return "exists"
  }
  const result = applyChange(staged?.text ?? before, change)
  if (result.state !== "changed") return result.state
  if (result.entry) {
    const parsed = parseCatalogItem(path, result.text)
    if (parsed.problems.length) throw new Error(parsed.problems.join("\n"))
    const candidate = { path, key: change.key, text: result.text, entry: parsed.entry }
    plan.items.set(path, candidate)
    if (validateCatalog) {
      const errors = catalogProblems(root, plan.items.values())
      if (errors.length) {
        if (previous) plan.items.set(path, previous)
        else plan.items.delete(path)
        throw new Error(errors.join("\n"))
      }
    }
    if (change.op === "add-entry") {
      for (const identity of entryIdentities(candidate.entry)) plan.identities.add(identity)
    } else if (previous && (change.op === "set" && isAgent(change.method))) {
      plan.identities = identities(plan.items.values())
    }
    if (change.op !== "write-file" && change.changelog) plan.log.push(changelogLine(date, candidate.entry, change.changelog))
  }
  if (before === result.text) plan.files.delete(path)
  else plan.files.set(path, { before, text: result.text })
  return null
}

function identities(items: Iterable<{ entry: Entry }>): Set<string> {
  const result = new Set<string>()
  for (const { entry } of items) for (const identity of entryIdentities(entry)) result.add(identity)
  return result
}

export function applyJsonl(root: string, text: string, { date, dryRun }: { date: string; dryRun: boolean }) {
  if (!calendarDate(date)) throw new Error("Use --date YYYY-MM-DD")
  const catalog = readCatalog(root)
  const records = text.split(/\r?\n/).flatMap((raw, index) => {
    if (!raw.trim()) return []
    const line = index + 1
    try {
      return [{ line, change: readChange(raw) }]
    } catch (error) {
      return [{ line, reason: message(error) }]
    }
  })

  function buildPlan(validateCatalog: boolean) {
    const plan: Plan = { items: new Map(catalog.map((item) => [item.path, item])), files: new Map(), log: [], identities: identities(catalog) }
    const results: ReportLine[] = records.map(({ line, change, reason }) => {
      if (!change) return { line, path: "", status: "skipped", reason }
      const report = { line, path: change.path, ...(isAgent(change.method) ? { review: true as const } : {}) }
      try {
        const skipped = applyOne(root, date, plan, change, validateCatalog)
        return skipped === null ? { ...report, status: "applied" } : { ...report, status: "skipped", reason: skipped }
      } catch (error) {
        return { ...report, status: "skipped", reason: message(error) }
      }
    })
    return { plan, results }
  }

  // Validate the proposed catalog before touching disk. If the batch introduces a
  // conflict, replay it with per-change checks so independent changes can still land.
  let { plan, results } = buildPlan(false)
  if (catalogProblems(root, plan.items.values()).length) ({ plan, results } = buildPlan(true))
  const changelog = "changelog.jsonl"
  if (plan.log.length) {
    const before = readTarget(root, changelog)
    const next = appendChangelog(before ?? "", plan.log)
    if (next !== before) plan.files.set(changelog, { before, text: next })
  }
  if (!dryRun) commitFiles(root, plan.files)
  return { dry_run: dryRun, files: [...plan.files.keys()].sort(), results }
}
