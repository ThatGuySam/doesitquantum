#!/usr/bin/env -S bun --no-install --no-env-file
// Hosted, read-only fallback for the desktop's updater checks. `gate` checks the age of the
// newest desktop observation in this checkout. `check` runs bounded checks through
// the normal CLI, dry-runs their proposals and writes a review summary. Nothing is applied.
// The observation and catalog key validators have no external dependencies.
import { spawnSync } from "node:child_process"
import { randomUUID } from "node:crypto"
import { appendFileSync, existsSync, mkdtempSync, readdirSync, readFileSync, realpathSync } from "node:fs"
import { join, relative, sep } from "node:path"
import { catalogKey } from "../../../scripts/product"
import { isObservation } from "./core/observations"

export const DESKTOP_VANTAGE = "tiki"
export const CHECKS = ["versions", "dependencies"] as const
export type Check = (typeof CHECKS)[number]

const HOUR_MS = 3_600_000
const CLOCK_SKEW_MS = 5 * 60_000
const RUN_TIMEOUT_MS = 240_000
const APPLY_TIMEOUT_MS = 120_000
const MAX_ROWS = 100
const MAX_LISTED = 30
const MAX_DIAGNOSTIC = 4_000
export const catalogCursor = (value: string) => value.length <= 200 && catalogKey(value)

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value)

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text)
  } catch {
    return undefined
  }
}

export interface Heartbeat {
  last: string | null
  age_hours: number | null
  max_age_hours: number
  offline: boolean
  unreadable: string[]
}

/** Ignore invalid rows and timestamps beyond the allowed clock skew. */
export function desktopHeartbeat(files: Iterable<{ name: string; text: string }>, now: Date, maxAgeHours: number): Heartbeat {
  let last: number | null = null
  const unreadable: string[] = []
  for (const { name, text } of files) {
    for (const [index, line] of text.split(/\r?\n/).entries()) {
      if (!line.trim()) continue
      const row = parseJson(line)
      if (!isObservation(row) || name !== `${row.host}.jsonl` || Date.parse(row.observed_at) > now.getTime() + CLOCK_SKEW_MS) {
        unreadable.push(`${name}:${index + 1}`)
        continue
      }
      if (row.vantage === DESKTOP_VANTAGE) last = Math.max(last ?? -Infinity, Date.parse(row.observed_at))
    }
  }
  const age = last === null ? null : Math.max(0, now.getTime() - last) / HOUR_MS
  return { last: last === null ? null : new Date(last).toISOString(), age_hours: age === null ? null : Math.round(age * 10) / 10,
    max_age_hours: maxAgeHours, offline: age === null || age > maxAgeHours, unreadable }
}

export function* readObservationFiles(root: string) {
  const dir = join(root, "observations", "tls")
  if (!existsSync(dir)) return
  for (const file of readdirSync(dir, { withFileTypes: true })) {
    if (file.isFile() && file.name.endsWith(".jsonl")) yield { name: file.name, text: readFileSync(join(dir, file.name), "utf8") }
  }
}

export interface Options {
  force: boolean
  checks: Check[]
  limit: number
  cursor?: string
  maxAgeHours: number
  date: string
}

function bounded(value: string | undefined, name: string, fallback: number, max: number): number {
  if (!value) return fallback
  const number = Number(value)
  if (!/^\d{1,6}$/.test(value) || number < 1 || number > max) throw new Error(`${name} must be a whole number from 1 to ${max}`)
  return number
}

/** Reads the workflow inputs. A scheduled run passes empty strings and gets the defaults. */
export function readOptions(env: Record<string, string | undefined>, now = new Date()): Options {
  const selected = env.FALLBACK_CHECKS || "all"
  const checks = selected === "all" ? [...CHECKS] : CHECKS.filter((check) => check === selected)
  if (!checks.length) throw new Error(`FALLBACK_CHECKS must be all, ${CHECKS.join(" or ")}`)
  const force = env.FALLBACK_FORCE || "false"
  if (force !== "true" && force !== "false") throw new Error("FALLBACK_FORCE must be true or false")
  const cursor = env.FALLBACK_CURSOR || undefined
  if (cursor !== undefined && !catalogCursor(cursor)) throw new Error("FALLBACK_CURSOR must be a catalog key such as npm/axios")
  return { force: force === "true", checks, limit: bounded(env.FALLBACK_LIMIT, "FALLBACK_LIMIT", 50, 200), cursor,
    maxAgeHours: bounded(env.FALLBACK_MAX_AGE_HOURS, "FALLBACK_MAX_AGE_HOURS", 48, 720), date: now.toISOString().slice(0, 10) }
}

export function gate({ force }: Pick<Options, "force">, heartbeat: Heartbeat): { run: boolean; reason: string } {
  const seen = heartbeat.last === null ? `No valid \`${DESKTOP_VANTAGE}\` observation was found.`
    : `The newest \`${DESKTOP_VANTAGE}\` observation is from ${heartbeat.last}, ${heartbeat.age_hours} h ago (limit ${heartbeat.max_age_hours} h).`
  if (force) return { run: true, reason: `${seen} The manual override requested checks.` }
  return heartbeat.offline ? { run: true, reason: `${seen} The fallback is eligible to run.` }
    : { run: false, reason: `${seen} The observation is current.` }
}

export interface RunReport {
  changes: number
  skipped: { key: string; reason: string }[]
  errors: { host: string; url: string; status: number | null; message: string }[]
  cursor: string | null
  sources_succeeded: number
}

const count = (n: unknown): n is number => typeof n === "number" && Number.isSafeInteger(n) && n >= 0

/** The CLI writes its run report as the last line of stderr. */
export function parseReport(stderr: string): RunReport | null {
  const value = parseJson(stderr.trim().split(/\r?\n/).at(-1) ?? "")
  if (!isRecord(value) || !count(value.changes) || !count(value.sources_succeeded) ||
    !(value.cursor === null || (typeof value.cursor === "string" && catalogCursor(value.cursor))) ||
    !Array.isArray(value.skipped) || !value.skipped.every((row) =>
      isRecord(row) && catalogKey(row.key) && typeof row.reason === "string") ||
    !Array.isArray(value.errors) || !value.errors.every((row) =>
      isRecord(row) && typeof row.host === "string" && typeof row.url === "string" &&
      (row.status === null || count(row.status)) && typeof row.message === "string")) return null
  return { changes: value.changes, cursor: value.cursor, skipped: value.skipped, errors: value.errors,
    sources_succeeded: value.sources_succeeded }
}

export interface Proposal { line: number; key: string; path: string; change: string; source: string }

const show = (value: unknown): string => value === null || value === undefined ? "none" : typeof value === "string" ? value : JSON.stringify(value)

/** One reviewable line per proposal. Line numbers match the dry-run report. */
export function readProposals(jsonl: string): Proposal[] {
  return jsonl.split(/\r?\n/).flatMap<Proposal>((raw, index) => {
    if (!raw.trim()) return []
    const value = parseJson(raw)
    if (!isRecord(value) || value.op !== "set" || !catalogKey(value.key) || typeof value.path !== "string" ||
      !isRecord(value.fields)) return [{ line: index + 1, key: "", path: "", change: "unreadable proposal", source: "" }]
    const fields = value.fields
    const expect: Record<string, unknown> = isRecord(value.expect) ? value.expect : {}
    const names = Object.keys(fields)
    const change = "latest_known_version" in fields ? `version ${show(expect.latest_known_version)} → ${show(fields.latest_known_version)}`
      : names.length === 1 && names[0] === "latest_known_version_checked" ? `refresh the check date to ${show(fields.latest_known_version_checked)}`
      : `set ${names.join(", ")}`
    const evidence: unknown = Array.isArray(value.evidence) ? value.evidence[0] : undefined
    return [{ line: index + 1, key: value.key, path: value.path, change,
      source: isRecord(evidence) && typeof evidence.url === "string" ? evidence.url : "" }]
  })
}

export interface ApplyLine { line: number; path: string; status: "applied" | "skipped"; reason?: string }

export function parseApply(stdout: string): ApplyLine[] | null {
  const value = parseJson(stdout)
  if (!isRecord(value) || value.dry_run !== true || !Array.isArray(value.results) ||
    !value.results.every((row) => isRecord(row) && count(row.line) && row.line > 0 && typeof row.path === "string" &&
      (row.status === "applied" || (row.status === "skipped" && typeof row.reason === "string")))) return null
  return value.results
}

/** Same rule as `applyFailures` in import-run.ts: a line that did not apply for a reason other than already being present. */
export function rejected(lines: readonly ApplyLine[]): ApplyLine[] {
  return lines.filter(({ status, reason }) => status === "skipped" && reason !== "unchanged")
}

export interface CheckResult {
  startCursor?: string
  expected?: { keys: string[]; cursor: string | null; sharedSources?: ReadonlyMap<string, readonly string[]> }
  check: Check
  exit: number | null
  seconds: number
  report: RunReport | null
  proposals: Proposal[]
  apply: ApplyLine[] | null
  diagnostics: string
}

function failure({ check, exit, report, proposals, apply, expected, startCursor }: CheckResult): string | undefined {
  if (exit !== 0) return "The updater exited before completing the check."
  if (!report) return "The updater did not return a valid report."
  if (report.changes !== proposals.length || proposals.some(({ key, path }) => !key || !path)) {
    return "The proposal file does not match the run report."
  }
  if (report.cursor && (!catalogCursor(report.cursor) || (startCursor && report.cursor <= startCursor))) {
    return "The updater returned an invalid resume cursor."
  }
  if (expected) {
    const keys = [...proposals, ...report.skipped].map(({ key }) => key)
    const incomplete = "The run report does not cover the expected catalog page."
    const missing = new Set(expected.keys)
    if (report.cursor !== expected.cursor || keys.some((key) => !missing.delete(key)) ||
      report.sources_succeeded > keys.length || report.sources_succeeded < proposals.length) return incomplete
    // A version 404 already has a keyed skip. A shared release list has one error for all its entries.
    let otherErrors = 0
    for (const error of report.errors) {
      if (check === "versions" && error.status === 404) continue
      const shared = expected.sharedSources?.get(error.url)
      if (shared) for (const key of shared) missing.delete(key)
      else otherErrors++
    }
    if (missing.size > otherErrors) return incomplete
  }
  if (proposals.length && (!apply || apply.length !== proposals.length ||
    proposals.some(({ line, path }, i) => apply[i]?.line !== line || apply[i]?.path !== path))) {
    return "Dry-run results are missing or do not match the proposals."
  }
}

export function checkFailed(result: CheckResult): boolean {
  return failure(result) !== undefined
}

function partial({ report, apply }: CheckResult): boolean {
  return !!report && (report.errors.length > 0 || rejected(apply ?? []).length > 0 ||
    report.sources_succeeded < report.changes + report.skipped.length)
}

/** Escapes text from registries and release feeds so it cannot add markup to the summary. */
export function plain(value: string, max = 200): string {
  const text = value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim()
  return (text.length > max ? `${text.slice(0, max - 1)}…` : text).replace(/[\\`*_[\]<>|~&!#@]/g, "\\$&")
}

function dryRun(apply: ApplyLine[] | null, line: number): string {
  const row = apply?.find((candidate) => candidate.line === line)
  if (!row) return "not checked"
  if (row.status === "applied") return "would apply"
  return row.reason === "unchanged" ? "already present" : `rejected: ${plain(row.reason ?? "no reason given", 160)}`
}

function renderCheck(result: CheckResult, limit: number): string[] {
  const { check, exit, report, proposals, apply } = result
  const problem = failure(result)
  const status = problem ? "failed" : partial(result) ? "partial" : "completed"
  const lines = ["", `### ${check} (${status})`, "",
    `Exit ${exit ?? "none (stopped or timed out)"} after ${result.seconds} s. ` + (report
      ? `${report.changes} proposals, ${report.skipped.length} skipped, ${report.errors.length} source errors, ${report.sources_succeeded} sources answered.`
      : "No usable run report.")]
  if (problem) lines.push("", problem)
  if (result.expected) lines.push("", `The planned page contains ${result.expected.keys.length} eligible entries.`)
  if (result.startCursor) lines.push("", `Started after ${plain(result.startCursor)}.`)
  if (exit === 2) lines.push("", "Exit 2 means the updater refused its arguments or the checkout's catalog did not load. The diagnostics below carry its message.")
  if (exit === 3) lines.push("", "Exit 3 means every requested source failed. Compare the source errors below with the runner's network access.")
  if ((problem || status === "partial") && result.expected) {
    lines.push("", `Retry the same page with \`FALLBACK_CHECKS=${check} FALLBACK_CURSOR=${result.startCursor ?? ""} FALLBACK_LIMIT=${limit}\`.`)
  }
  if (!problem && report?.cursor) {
    if (status === "partial") lines.push("", "Review unanswered checks and rejected proposals before advancing.")
    lines.push("", `More entries remain after \`${report.cursor}\`. The next page uses \`FALLBACK_CHECKS=${check} FALLBACK_CURSOR=${report.cursor} FALLBACK_LIMIT=${limit}\`.`)
  }
  if (proposals.length) {
    lines.push("", `#### Proposals (${Math.min(proposals.length, MAX_ROWS)} of ${proposals.length})`, "",
      "| Line | Entry | Proposed change | Source | Dry run |", "| --- | --- | --- | --- | --- |",
      ...proposals.slice(0, MAX_ROWS).map(({ line, key, change, source }) =>
        `| ${line} | ${plain(key)} | ${plain(change)} | ${plain(source)} | ${dryRun(problem ? null : apply, line)} |`))
  }
  if (report?.errors.length) {
    lines.push("", `#### Source errors (${Math.min(report.errors.length, MAX_LISTED)} of ${report.errors.length})`, "",
      ...report.errors.slice(0, MAX_LISTED).map(({ host, status, message, url }) =>
        `- ${plain(host)}: ${status === null ? "no response" : `HTTP ${status}`}, ${plain(message)} (${plain(url)})`))
  }
  if (report?.skipped.length) {
    const reasons = Map.groupBy(report.skipped, ({ reason }) => reason)
    lines.push("", "#### Skipped entries by reason", "",
      ...[...reasons].sort((a, b) => b[1].length - a[1].length).slice(0, MAX_LISTED).map(([reason, rows]) =>
        `- ${plain(reason, 120)}: ${rows.length}, for example ${plain(rows[0]!.key)}`))
  }
  if (problem && result.diagnostics.trim()) {
    const tail = result.diagnostics.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, " ").trim().slice(-MAX_DIAGNOSTIC).replaceAll("~~~", "~~ ~")
    lines.push("", "#### Diagnostics", "", "~~~text", tail, "~~~")
  }
  return lines
}

export interface SummaryInput {
  heartbeat: Heartbeat
  decision: { run: boolean; reason: string }
  options: Options
  results: CheckResult[]
  context: { event: string; ref: string; sha: string }
}

export function renderSummary({ heartbeat, decision, options, results, context }: SummaryInput): string {
  const lines = ["## Hosted updater fallback", "",
    "Read-only preview. Review proposals separately before applying any changes.", "",
    `- ${decision.reason}`,
    "- Observation freshness cannot confirm that version or dependency checks ran.",
    `- ${options.date} UTC, ${plain(context.event)} on ${plain(context.ref)}${context.sha ? ` at ${plain(context.sha.slice(0, 12))}` : ""}.`,
    `- Selected ${options.checks.join(", ")}, up to ${options.limit} entries per check${options.cursor ? `, after ${plain(options.cursor)}` : ""}.`]
  if (heartbeat.unreadable.length) {
    lines.push(`- Ignored ${heartbeat.unreadable.length} invalid or future-dated rows, first at ${plain(heartbeat.unreadable[0]!)}.`)
  }
  if (!results.length) lines.push(decision.run ? "- Checks did not run." : "- Checks skipped. Set `FALLBACK_FORCE=true` to override the gate.")
  for (const result of results) lines.push(...renderCheck(result, options.limit))
  return `${lines.join("\n")}\n`
}

/** The child's whole environment: only these names, and only when set, so an unset name is absent rather than "undefined". */
export const childEnv = (env: Record<string, string | undefined>): Record<string, string> =>
  Object.fromEntries(["PATH", "HOME", "TMPDIR"].flatMap((name): [string, string][] => env[name] === undefined ? [] : [[name, env[name]!]]))

function cli(root: string, args: string[], timeoutMs: number) {
  const started = Date.now()
  // The child gets no token. GitHub release checks use the public Atom feed.
  const { status, signal, error, stdout, stderr } = spawnSync(process.execPath,
    ["--no-install", "--no-env-file", join(root, "packages/updater/src/cli.ts"), ...args],
    { cwd: root, encoding: "utf8", timeout: timeoutMs, maxBuffer: 64 * 1024 * 1024, env: childEnv(process.env) })
  const notes = [stderr ?? "", signal ? `Stopped by ${signal}. The limit was ${timeoutMs / 1000} s.` : "", error?.message ?? ""]
  return { exit: status, stdout: stdout ?? "", stderr: notes.filter(Boolean).join("\n"), seconds: Math.round((Date.now() - started) / 100) / 10 }
}

export function runCheck(root: string, check: Check, options: Options, outDir: string, expected: CheckResult["expected"]): CheckResult {
  const file = join(outDir, `${check}.jsonl`)
  const args = ["update", check, "--dry-run", "--date", options.date, "--limit", String(options.limit), "--out", file]
  if (options.cursor) args.push("--cursor", options.cursor)
  const run = cli(root, args, RUN_TIMEOUT_MS)
  const output = run.exit === 0 && existsSync(file)
  const proposals = output ? readProposals(readFileSync(file, "utf8")) : []
  const dry = proposals.length ? cli(root, ["apply", file, "--dry-run", "--date", options.date], APPLY_TIMEOUT_MS) : undefined
  const apply = dry?.exit === 0 ? parseApply(dry.stdout) : null
  return { check, expected, startCursor: options.cursor, exit: run.exit, seconds: run.seconds + (dry?.seconds ?? 0),
    report: run.exit === 0 && !output ? null : parseReport(run.stderr), proposals, apply,
    diagnostics: [run.stderr, dry && apply === null ? `${dry.stdout}\n${dry.stderr}` : ""].filter(Boolean).join("\n") }
}

const command = (text: string) => text.replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A")

/** Prints text that may quote remote sources with workflow commands disabled. */
function printUntrusted(title: string, text: string) {
  const token = randomUUID()
  console.log(`::group::${title}\n::stop-commands::${token}\n${text.trimEnd()}\n::${token}::\n::endgroup::`)
}

function publish(markdown: string) {
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown)
  printUntrusted("Review summary", markdown)
}

// The CLI starts strictly after its cursor. Each command has a different eligible set.
export function planPage(options: Options, eligible: readonly string[], rotate: boolean) {
  const keys = eligible.toSorted()
  const start = options.cursor ? keys.indexOf(options.cursor) : -1
  if (options.cursor && start < 0) throw new Error("The resume key is no longer eligible for this check")
  let offset = start + 1
  if (rotate && !options.cursor && keys.length > options.limit) {
    const day = Math.floor(Date.parse(options.date) / 86_400_000)
    offset = (day % Math.ceil(keys.length / options.limit)) * options.limit
  }
  const page = keys.slice(offset, offset + options.limit)
  return {
    options: { ...options, cursor: offset > 0 ? keys[offset - 1] : undefined },
    expected: { keys: page, cursor: offset + page.length < keys.length ? page.at(-1)! : null },
  }
}

export function scratchDirectory(root: string, parent: string) {
  const base = realpathSync(parent)
  const path = relative(realpathSync(root), base)
  if (path !== ".." && !path.startsWith(`..${sep}`)) throw new Error("Select a scratch directory outside the checkout")
  return mkdtempSync(join(base, "updater-fallback-"))
}

async function runChecks(root: string, options: Options, outDir: string, rotate: boolean) {
  const [{ readCatalog }, { versionTarget }, { dependencyTarget }] = await Promise.all([
    import("./local"), import("./core/commands/versions"), import("./core/commands/dependencies"),
  ])
  const catalog = readCatalog(root)
  const plans = options.checks.map(check => {
    const sharedSources = new Map<string, string[]>()
    const keys = catalog.flatMap(({ entry, key }) => {
      const target = check === "versions" ? versionTarget(entry) : dependencyTarget(entry, key)
      if (target?.kind === "go") sharedSources.set(target.url, [...(sharedSources.get(target.url) ?? []), key])
      return target ? [key] : []
    })
    const page = planPage(options, keys, rotate)
    return { check, options: page.options, expected: { ...page.expected, sharedSources } }
  })
  return plans.map(({ check, options, expected }) => runCheck(root, check, options, outDir, expected))
}

if (import.meta.main) {
  const root = join(import.meta.dir, "../../..")
  const [mode, scratch] = process.argv.slice(2)
  try {
    const now = new Date()
    const options = readOptions(process.env, now)
    const heartbeat = desktopHeartbeat(readObservationFiles(root), now, options.maxAgeHours)
    const decision = gate(options, heartbeat)
    const context = { event: process.env.GITHUB_EVENT_NAME ?? "local", ref: process.env.GITHUB_REF_NAME ?? "checkout", sha: process.env.GITHUB_SHA ?? "" }
    if (mode === "gate") {
      if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `run=${decision.run}\n`)
      if (decision.run) console.log(decision.reason)
      else publish(renderSummary({ heartbeat, decision, options, results: [], context }))
    } else if (mode === "check" && scratch && !decision.run) {
      publish(renderSummary({ heartbeat, decision, options, results: [], context }))
    } else if (mode === "check" && scratch) {
      const outDir = scratchDirectory(root, scratch)
      const results = await runChecks(root, options, outDir, context.event === "schedule")
      publish(renderSummary({ heartbeat, decision, options, results, context }))
      for (const result of results) {
        const refused = rejected(result.apply ?? []).length
        if (result.proposals.length) printUntrusted(`${result.check} proposals as JSONL`, readFileSync(join(outDir, `${result.check}.jsonl`), "utf8"))
        if (checkFailed(result)) console.log(`::error title=Updater fallback::${command(`${result.check} check failed. ${failure(result)}`)}`)
        else if (partial(result)) console.log(`::warning title=Updater fallback::${result.check} was partial. ${result.report?.sources_succeeded} of ${result.expected?.keys.length} entries answered, ${result.report?.errors.length} source errors and ${refused} rejected proposals. See the run summary.`)
      }
      process.exitCode = results.some(checkFailed) ? 1 : 0
    } else {
      console.error("Usage: fallback-run.ts gate | check SCRATCH_DIRECTORY")
      process.exitCode = 2
    }
  } catch (error) {
    console.log(`::error title=Updater fallback::${command(error instanceof Error ? error.message : String(error))}`)
    process.exitCode = 2
  }
}
