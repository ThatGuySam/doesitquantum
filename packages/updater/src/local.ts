import { createHash } from "node:crypto"
import { lstatSync, mkdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { dependencyIndex } from "../../../scripts/dependencies"
import { duplicateProblems } from "../../../scripts/duplicates"
import { appendFlags, DEPENDENCY_INFERENCE_METHOD, DEPENDENCY_INFERENCE_SIGNAL, flagIdentity, latestFlags, parseFlags, type FlagRecord } from "../../../scripts/flags"
import { entryKey, loadMarkdownCatalog, parseCatalogItem, validateRelationships } from "../../../scripts/markdown"
import { calendarDate, utcTimestamp, type Entry } from "../../../scripts/schema"
import { appendChangelog, changelogLine } from "./core/changelog"
import { digestPath } from "./core/digest"
import { entryIdentities } from "./core/map"
import { applyChange, isAgent, readChange } from "./core/patch"
import { revocation } from "./core/revoke"
import type { CatalogInput, Change, FlagChange, RevokeChange } from "./core/types"
import { isInferenceChange, requireInferenceBatch } from "./inference-local"

export function readCatalog(root: string, allowPendingSetupFor?: ReadonlySet<string> | "scan"): CatalogInput[] {
  const { items, problems } = loadMarkdownCatalog(root, allowPendingSetupFor === "scan" ? { allowPendingSetup: true } : { allowPendingSetupFor })
  const errors = [...problems, ...duplicateProblems(root, items)]
  if (errors.length) throw new Error(errors.join("\n"))
  return items.map((item) => ({ ...item, key: entryKey(item.entry), text: readFileSync(join(root, item.path), "utf8") }))
}

type ReportLine = { line: number; path: string; status: "applied" | "skipped"; reason?: string; review?: true }
type Staged = { before: string | undefined; text: string | undefined }
type Plan = {
  items: Map<string, CatalogInput>
  removed: Map<string, Entry>
  files: Map<string, Staged>
  log: ReturnType<typeof changelogLine>[]
  identities: Set<string>
  flags: Map<string, FlagRecord>
  flagLog: FlagRecord[]
  validatedInference: boolean
  recordedAt?: string
}

function catalogProblems(root: string, items: Iterable<CatalogInput>) {
  const entries = [...items]
  return entries.length
    ? [...validateRelationships(entries), ...duplicateProblems(root, entries, { checkStaleExceptions: false })]
    : ["Catalog must contain an entry"]
}

function removedDependency(items: Iterable<CatalogInput>, removed: Iterable<Entry>): string | undefined {
  const targets = dependencyIndex([...removed])
  if (!targets.size) return
  for (const { entry, key } of items) {
    const edge = [entry, ...(entry.versions ?? [])]
      .flatMap(({ dependencies }) => dependencies ?? [])
      .find(({ target }) => targets.has(target))
    if (edge) return `${key} depends on ${edge.target}`
  }
}

function message(error: unknown): string {
  return error instanceof Error ? error.message : String(error)
}

function readTarget(root: string, path: string): string | undefined {
  const segments = path.split("/")
  const allowed = digestPath(path) ||
    ["catalog", "lists", "changelog.jsonl", "flags.jsonl", "signals.json", "observations"].includes(segments[0] ?? "")
  if (!allowed || !segments.every((segment) => /^[a-z0-9@][a-z0-9@._-]*$/i.test(segment) && !segment.endsWith("."))) {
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
      if (file.text === undefined) unlinkSync(join(root, path))
      else writeTarget(root, path, file.text)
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

function applyOne(root: string, date: string, plan: Plan, change: Exclude<Change, FlagChange | RevokeChange>,
  validateCatalog: boolean, revoke?: RevokeChange): string | null {
  const { path } = change
  const staged = plan.files.get(path)
  const before = staged ? staged.before : readTarget(root, path)
  const previous = plan.items.get(path)
  if (change.op === "set" && !previous) throw new Error("Path is not a catalog entry")
  if (change.op === "add-entry" && entryIdentities(change.entry).some((identity) => plan.identities.has(identity))) {
    return "exists"
  }
  const additionalStatusNote = revoke?.rule === "dev-tool-network" && change.op === "set" && change.changelog?.type === "status"
    ? { ...change.changelog, capability: "signatures" as const } : undefined
  const result = applyChange(staged ? staged.text : before, change,
    { allowPendingSetup: revoke?.rule === "requires-declared", additionalStatusNote, validatedInference: plan.validatedInference })
  if (result.state === "removed" && change.op === "remove-entry") {
    if (!previous) throw new Error("Path is not a catalog entry")
    plan.items.delete(path)
    if (validateCatalog) {
      const dependency = removedDependency(plan.items.values(), [result.entry])
      const errors = dependency ? [dependency] : catalogProblems(root, plan.items.values())
      if (errors.length) {
        plan.items.set(path, previous)
        throw new Error(errors.join("\n"))
      }
    }
    plan.removed.set(path, result.entry)
    plan.identities = identities(plan.items.values())
    if (before === undefined) plan.files.delete(path)
    else plan.files.set(path, { before, text: undefined })
    plan.log.push(changelogLine(date, result.entry, { type: "removed", summary: change.reason }, change.method,
      { recorded_at: plan.recordedAt, source: change.evidence[0]?.url }))
    return null
  }
  if (result.state !== "changed") return result.state
  if (result.entry) {
    const parsed = parseCatalogItem(path, result.text)
    if (parsed.problems.length) throw new Error(parsed.problems.join("\n"))
    const candidate = { path, key: change.key, text: result.text, entry: parsed.entry }
    plan.items.set(path, candidate)
    if (validateCatalog) {
      const dependency = removedDependency([candidate], plan.removed.values())
      const errors = dependency ? [dependency] : catalogProblems(root, plan.items.values())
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
    if ((change.op === "set" || change.op === "add-entry") && change.changelog) {
      const method = revoke ? `auto-revoke:${revoke.rule}` :
        change.method === DEPENDENCY_INFERENCE_METHOD ? change.method : undefined
      const version = change.op === "set" && change.changelog.type === "corrected" &&
        typeof change.fields.latest_known_version === "string" &&
        Object.keys(change.fields).every((key) => /^latest_known_version(?:_source|_checked)?$/.test(key))
      const capability = change.changelog.type === "status" ? candidate.entry[change.changelog.capability] : undefined
      const provenance = { recorded_at: plan.recordedAt, source: change.evidence[0]?.url ?? capability?.sources[0]?.url,
        ...(version ? { field: "latest_known_version" as const } : {}) }
      plan.log.push(changelogLine(date, candidate.entry, change.changelog, method, provenance))
      if (additionalStatusNote) {
        plan.log.push(changelogLine(date, candidate.entry, additionalStatusNote, method, provenance))
      }
    }
  }
  if (before === result.text) plan.files.delete(path)
  else plan.files.set(path, { before, text: result.text })
  return null
}

function recordFlag(date: string, plan: Plan, change: FlagChange | RevokeChange,
  statuses?: Pick<FlagRecord, "from" | "to">): string | null {
  const { key, path, capability, evidence } = change
  const item = plan.items.get(path)
  if (!item || item.key !== key) throw new Error("Flag key and path must identify a catalog entry")
  let record: FlagRecord
  if ("id" in change) {
    const previous = plan.flags.get(change.id)
    if (!previous || previous.key !== key || previous.capability !== capability) throw new Error("Flag does not exist for this capability")
    if (previous.state !== "open") return "unchanged"
    if (previous.signal === DEPENDENCY_INFERENCE_SIGNAL && !plan.validatedInference) {
      throw new Error("Dependency inference flags must be resolved by reconciliation")
    }
    record = { ...previous, state: change.state, evidence, method: change.method, reason: change.reason }
  } else {
    const { flag } = change
    const id = createHash("sha256").update(flagIdentity(key, capability, flag)).digest("hex").slice(0, 16)
    const previous = plan.flags.get(id)
    if (previous && !statuses) return "unchanged"
    record = { ...flag, id, key, capability, opened: previous?.opened ?? date,
      opened_at: previous ? previous.opened_at : plan.recordedAt, evidence,
      method: statuses && change.op === "revoke" ? `auto-revoke:${change.rule}` : change.method,
      state: statuses ? "revoked" : "open", ...statuses }
  }
  plan.flags.set(record.id, record)
  plan.flagLog.push(record)
  return null
}

function identities(items: Iterable<{ entry: Entry }>): Set<string> {
  const result = new Set<string>()
  for (const { entry } of items) for (const identity of entryIdentities(entry)) result.add(identity)
  return result
}

export function applyJsonl(root: string, text: string, { date, dryRun, recordedAt }:
  { date: string; dryRun: boolean; recordedAt?: string }) {
  if (!calendarDate(date)) throw new Error("Use --date YYYY-MM-DD")
  if (recordedAt !== undefined && (!utcTimestamp(recordedAt) || !recordedAt.startsWith(date))) {
    throw new Error("Apply timestamp must match the UTC apply date")
  }
  const records = text.split(/\r?\n/).flatMap<{ line: number; change?: Change; reason?: string }>((raw, index) => {
    if (!raw.trim()) return []
    const line = index + 1
    try {
      return [{ line, change: readChange(raw) }]
    } catch (error) {
      return [{ line, reason: message(error) }]
    }
  })
  const pending = new Set(records.flatMap(({ change }) =>
    change?.op === "revoke" && change.rule === "requires-declared" ? [change.path] : []))
  const catalog = readCatalog(root, pending)
  const applicable = new Set(catalog.flatMap(({ entry }) =>
    entry.applicability?.value === "not-applicable" ? [] : entryIdentities(entry)))
  const flagPath = "flags.jsonl"
  const oldFlags = readTarget(root, flagPath)
  const flags = parseFlags(oldFlags ?? "")
  const proposed = records.flatMap(({ change }) => change ? [change] : [])
  const validatedInference = proposed.some(isInferenceChange)
  if (validatedInference) {
    if (proposed.length !== records.length || !proposed.every(isInferenceChange)) {
      throw new Error("Dependency inference must be applied as its own complete batch")
    }
    requireInferenceBatch(catalog, date, flags, proposed, (path) => readTarget(root, path))
  }
  const candidates = records.flatMap(({ change }) => change?.op === "revoke" ? [change] : [])
  const registry = candidates.some(({ rule }) => rule === "first-party-table") ? readTarget(root, "signals.json") : undefined
  const signals: unknown = registry === undefined ? [] : JSON.parse(registry)
  const bySignal = Map.groupBy(candidates, ({ flag }) => flag.signal)
  const holdRevokes = candidates.length > 5 || [...bySignal.values()].some((group) => group.length > 2)

  function buildPlan(validateCatalog: boolean) {
    const plan: Plan = { items: new Map(catalog.map((item) => [item.path, item])), removed: new Map(), files: new Map(), log: [],
      identities: identities(catalog), flags: latestFlags(flags), flagLog: [], recordedAt, validatedInference }
    const results: ReportLine[] = records.map(({ line, change, reason }) => {
      if (!change) return { line, path: "", status: "skipped", reason }
      const report = { line, path: change.path, ...(isAgent(change.method) ? { review: true as const } : {}) }
      try {
        let skipped: string | null
        if (change.op === "flag") {
          skipped = recordFlag(date, plan, change)
        } else if (change.op === "revoke") {
          const item = plan.items.get(change.path)
          if (!item || item.key !== change.key) throw new Error("Revoke key and path must identify a catalog entry")
          const patch = revocation(change, item.entry, date, signals, applicable)
          if (!patch || patch.changelog?.type !== "status") skipped = "unchanged"
          else if (holdRevokes) {
            skipped = recordFlag(date, plan, { ...change, flag: { ...change.flag, severity: "revoke-candidate" } })
          } else {
            skipped = applyOne(root, date, plan, patch, validateCatalog, change)
            if (skipped === null) {
              const status = { from: patch.changelog.from, to: patch.changelog.to }
              recordFlag(date, plan, change, status)
              if (change.rule === "dev-tool-network") recordFlag(date, plan, { ...change, capability: "signatures" }, status)
            }
          }
        } else {
          skipped = applyOne(root, date, plan, change, validateCatalog)
        }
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
  if (removedDependency(plan.items.values(), plan.removed.values()) || catalogProblems(root, plan.items.values()).length) {
    ({ plan, results } = buildPlan(true))
  }
  if (validatedInference && results.some(({ status }) => status !== "applied")) {
    throw new Error(`Dependency inference batch rejected: ${results.filter(({ status }) => status !== "applied")
      .map(({ path, reason }) => `${path}: ${reason}`).join("; ")}`)
  }
  const changelog = "changelog.jsonl"
  if (plan.log.length) {
    const before = readTarget(root, changelog)
    const next = appendChangelog(before ?? "", plan.log)
    if (next !== before) plan.files.set(changelog, { before, text: next })
  }
  const nextFlags = appendFlags(oldFlags ?? "", plan.flagLog)
  if (nextFlags !== (oldFlags ?? "")) plan.files.set(flagPath, { before: oldFlags, text: nextFlags })
  if (!dryRun) {
    if (validatedInference) {
      requireInferenceBatch(readCatalog(root), date, parseFlags(readTarget(root, flagPath) ?? ""), proposed,
        (path) => readTarget(root, path))
    }
    commitFiles(root, plan.files)
  }
  return { dry_run: dryRun, files: [...plan.files.keys()].sort(), results }
}
