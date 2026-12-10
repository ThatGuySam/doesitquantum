import { parseChangelog } from "../../../../scripts/changes"
import { parseFlags } from "../../../../scripts/flags"
import { isAppEcosystem } from "../../../../scripts/identity"
import { catalogKey } from "../../../../scripts/product"
import { calendarDate, utcTimestamp } from "../../../../scripts/schema"
import { readObservations } from "./observations"
import { compareText, type CatalogInput, type WriteFileChange } from "./types"

const PROJECT = "https://github.com/ThatGuySam/doesitquantum"
const CHANGELOG = `${PROJECT}/blob/main/changelog.jsonl`
const TOP_VERSIONS = 5
const TOP_ADDITIONS = 5

type Inline = string | { label: string; href: string }
type Section = { title: string; rows: Inline[][] }
type Format = "markdown" | "text" | "html"

interface DigestInputs {
  changelog: string
  flags: string
  observations: string[]
  catalog: Pick<CatalogInput, "entry" | "key" | "path">[]
  scores?: ReadonlyMap<string, number>
  published?: ReadonlyMap<string, number>
  start: number
  end: number
}

export function digestRange(since: string, end: number): { start: number; end: number } {
  const duration = /^([1-9]\d*)(h|d)$/.exec(since)
  const start = duration ? end - Number(duration[1]) * (duration[2] === "h" ? 3600_000 : 86_400_000) : NaN
  if (!new Date(end).toJSON() || !new Date(start).toJSON()) {
    throw new Error("Use --since with a duration such as 24h or 7d and --end with an ISO date and time")
  }
  return { start, end }
}

function entryUrl(key: string) {
  return `https://doesitquantum.com/${key.split("/").map(encodeURIComponent).join("/")}/`
}

function escapeHtml(value: string) {
  const html: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }
  return value.replace(/[&<>"']/g, (character) => html[character]!)
}
function escapeMarkdown(value: string) {
  return value.replace(/[\\()[\]<>*&_`#!~|]/g, "\\$&")
    .replace(/\b(https?:)(?=\/\/)|\b(www)(?=\.)/gi, "$1$2\u200b")
}
function safeHref(url: string) {
  return url.replace(/[()<>\s]/g, encodeURIComponent)
}
function singleLine(text: string) {
  return text.replace(/\s+/g, " ").trim()
}

function render(format: Format, start: number, end: number, sections: Section[], dateOnly: boolean): string {
  const title = "Does It Quantum daily digest"
  const range = `UTC window ${new Date(start).toISOString()} to ${new Date(end).toISOString()}`
  const legacy = "Some older records have only a UTC date. Their dates are interpreted as midnight."
  const row = (items: Inline[]) => items.map((item) => {
    if (typeof item === "string") {
      const spaced = item.replace(/\s+/g, " ")
      return format === "html" ? escapeHtml(spaced) : format === "markdown" ? escapeMarkdown(spaced) : spaced
    }
    const label = singleLine(item.label)
    if (format === "text") return `${label} (${item.href})`
    if (format === "html") return `<a href="${escapeHtml(item.href)}">${escapeHtml(label)}</a>`
    return `[${escapeMarkdown(label)}](${safeHref(item.href)})`
  }).join("")
  if (format === "html") {
    const content = sections.map(({ title, rows }) =>
      `<h2>${escapeHtml(title)}</h2>\n<ul>\n${rows.map((items) => `<li>${row(items)}</li>`).join("\n")}\n</ul>`).join("\n")
    return `<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><title>${title}</title></head>\n<body>\n<h1>${title}</h1>\n<p>${range}</p>\n${dateOnly ? `<p>${legacy}</p>\n` : ""}${content}\n</body></html>\n`
  }
  const header = (level: number, heading: string) => format === "text" ? heading : `${"#".repeat(level)} ${heading}`
  return [header(1, title), range, ...(dateOnly ? [legacy] : []),
    ...sections.map(({ title, rows }) => `${header(2, title)}\n\n${rows.map((items) => `- ${row(items)}`).join("\n")}`),
  ].join("\n\n") + "\n"
}

export function generateDigest(input: DigestInputs) {
  const { start, end, catalog, scores, published } = input
  if (!Number.isFinite(start) || !Number.isFinite(end) || start >= end ||
    !new Date(start).toJSON() || !new Date(end).toJSON()) throw new Error("Expected a valid digest range")
  const within = (time: number) => start < time && time <= end
  const byKey = new Map(catalog.map((item) => [item.key, item]))
  const include = (key: string) => !isAppEcosystem(key.split("/", 1)[0] ?? "") ||
    (byKey.has(key) && byKey.get(key)?.entry.priority !== "low")
  const named = (key: string): Inline => ({ label: byKey.get(key)?.entry.name ?? key, href: entryUrl(key) })
  const retainedLines = (text: string) => text.trimEnd().split("\n").map((line) => line.trimEnd())
  let dateOnly = false
  function timeFor(recorded: string | undefined, raw: string, date: string) {
    const committed = published?.get(raw)
    if (recorded !== undefined) return Date.parse(recorded)
    if (committed !== undefined) return committed
    const fallback = Date.parse(date)
    dateOnly ||= within(fallback)
    return fallback
  }
  const logLines = retainedLines(input.changelog)
  const changes = input.changelog.trim() ? parseChangelog(input.changelog).map((change, index) => ({
    ...change, key: `${change.ecosystem}/${change.id}`, time: timeFor(change.recorded_at, logLines[index]!, change.date),
  })).filter(({ key, time, type }) => within(time) && (type === "removed" || include(key))).sort((a, b) =>
    b.time - a.time || compareText(a.key, b.key) || compareText(String(a.capability), String(b.capability)) ||
    compareText(a.summary, b.summary)) : []
  const lookup = (key: string, source?: string, capability?: unknown) => {
    if (source) return source
    const item = byKey.get(key)
    const evidence = capability === "key_exchange" || capability === "signatures" ? item?.entry[capability].sources[0]?.url : undefined
    return evidence ?? (item ? `${PROJECT}/blob/main/${item.path.split("/").map(encodeURIComponent).join("/")}` : CHANGELOG)
  }
  const status = changes.filter(({ type }) => type === "status")
  const added = changes.filter(({ type }) => type === "added")
  const removed = changes.filter(({ type }) => type === "removed")
  const versions = changes.filter(({ type, field, summary }) => type === "corrected" &&
    (field === "latest_known_version" || /^Record (?:[\w-]+[-_])?v?\d+(?:[._]\d+)+(?:[-+][\w.-]+)?\.$/.test(summary)))
  const versionRows = new Set(versions)
  const corrected = changes.filter((change) => change.type === "corrected" && !versionRows.has(change))

  const flagLines = retainedLines(input.flags).filter(Boolean)
  const seenFlags = new Set<string>()
  const flags = parseFlags(input.flags).flatMap((flag, index) => {
    if (seenFlags.has(flag.id)) return []
    seenFlags.add(flag.id)
    const time = timeFor(flag.opened_at, flagLines[index]!, flag.opened)
    return within(time) && include(flag.key) ? [{ ...flag, time }] : []
  }).sort((a, b) => b.time - a.time || compareText(a.key, b.key) || compareText(a.id, b.id))
  const observations = input.observations.flatMap((log) => readObservations(log).filter((row) => within(Date.parse(row.observed_at))))
    .sort((a, b) => compareText(a.host, b.host) || compareText(a.observed_at, b.observed_at) || compareText(a.probe, b.probe))
  const byHost = Map.groupBy(observations, ({ host }) => host)
  const counts = { status: status.length, flags: flags.length, added: added.length, versions: versions.length,
    corrections: corrected.length, removed: removed.length, observations: observations.length }
  const summaries: Inline[][] = [[
    `${counts.status} status changes · ${counts.flags} new flags · ${counts.added} new entries · ${counts.versions} version bumps · ` +
    `${counts.corrections} corrections · ${counts.removed} removals · ${counts.observations} TLS observations`,
  ]]
  const priority = (a: { key: string; time: number }, b: { key: string; time: number }) =>
    (scores?.get(b.key) ?? 0) - (scores?.get(a.key) ?? 0) || b.time - a.time || compareText(a.key, b.key)
  const sections: Section[] = [
    ...(status.length ? [{ title: "Status changes", rows: status.map(({ key, capability, from, to, summary, source }): Inline[] => [
      named(key), ` · ${capability === "key_exchange" ? "Key exchange" : "Signatures"} · ${from} → ${to}. ${summary} `,
      { label: "Source", href: lookup(key, source, capability) },
    ]) }] : []),
    { title: "Counts", rows: summaries },
  ]
  if (flags.length) sections.push({ title: "New flags", rows: flags.map((flag) => [
    named(flag.key), ` · ${flag.severity} · ${flag.kind}. ${flag.summary} `,
    { label: "Source", href: flag.evidence[0]!.url },
  ]) })
  if (added.length) sections.push({ title: "New entries by ecosystem", rows: [...Map.groupBy(added, ({ ecosystem }) => ecosystem)]
    .sort(([a], [b]) => compareText(a, b)).map(([ecosystem, entries]) => {
      const leading = entries.filter(({ key }) => catalogKey(key)).sort(priority).slice(0, TOP_ADDITIONS)
      const row: Inline[] = [`${ecosystem}: ${entries.length}`]
      if (leading.length) row.push(" · ", ...leading.flatMap(({ key }, index) => index ? [", ", named(key)] : [named(key)]))
      if (entries.length > leading.length) row.push(` and ${entries.length - leading.length} more in the `,
        { label: "changelog", href: CHANGELOG })
      return row
    }) })
  if (versions.length) sections.push({ title: `Version bumps (${versions.length})`, rows:
    versions.toSorted(priority).slice(0, TOP_VERSIONS).map(({ key, summary }) => [named(key), ` · ${summary}`]) })
  if (removed.length) sections.push({ title: "Removed entries", rows: removed.map(({ key, summary, source }) => [
    `${key} · ${summary} `, { label: "Source", href: lookup(key, source) },
  ]) })
  if (corrected.length) sections.push({ title: "Corrections", rows: [[
    `${corrected.length} catalog corrections · `, { label: "Changelog", href: CHANGELOG },
  ]] })
  if (observations.length) sections.push({ title: `TLS observations (${byHost.size} hostnames)`, rows: [...byHost].map(([host, rows]) => {
    const samples = rows.map(({ probe, outcome }) => `${probe} ${outcome}`).join(", ")
    const keys = [...new Set(rows.flatMap(({ entries }) => entries))].filter(include).sort(compareText)
    const row: Inline[] = [`${host} · ${samples}`]
    if (keys.length) row.push(" · ", ...keys.flatMap((key, index) => index ? [", ", named(key)] : [named(key)]))
    return row
  }) })
  return { counts, markdown: render("markdown", start, end, sections, dateOnly),
    text: render("text", start, end, sections, dateOnly), html: render("html", start, end, sections, dateOnly) }
}

export function digestPath(path: string): boolean {
  const match = /^docs\/digest\/(latest|\d{4}-\d\d-\d\d)\.md$/.exec(path)
  return !!match && (match[1] === "latest" || calendarDate(match[1]))
}

export function digestEnd(markdown: string): string {
  const window = /^# Does It Quantum daily digest\n\nUTC window (\S+) to (\S+)\n/.exec(markdown)
  const [start, end] = window?.slice(1) ?? []
  if (!utcTimestamp(start) || !utcTimestamp(end) || start >= end || !calendarDate(end.slice(0, 10))) {
    throw new Error("Expected a generated digest with a UTC window")
  }
  return end
}

export function digestChanges(markdown: string): WriteFileChange[] {
  const end = digestEnd(markdown)
  return ["latest", end.slice(0, 10)].map((file) => ({
    op: "write-file", key: "digest/daily", path: `docs/digest/${file}.md`, method: "digest:daily",
    evidence: [{ url: CHANGELOG, retrieved_at: end }], content: markdown,
  }))
}
