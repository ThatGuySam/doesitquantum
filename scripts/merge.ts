import { mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { stringify } from "yaml"
import { compareVersions } from "../packages/cli/src/version"
import { type CatalogItem, entryFile, entryKey, parseEntry, renderListCredits, renderStatements, validateRelationships } from "./markdown"
import { catalogKey, type VersionNote } from "./product"
import { calendarDate, httpsUrl, isRecord, nonEmpty, type Entry } from "./schema"
import { statusChanged } from "./status-history"

interface Release {
  entry: string
  version: string
  released: string | null
  source: string
  verified_green?: string[]
}

interface Group {
  target: string
  name: string
  current: string
  releases: Release[]
}

function isRelease(value: unknown): value is Release {
  return isRecord(value) && catalogKey(value.entry) && nonEmpty(value.version) &&
    (value.released === null || calendarDate(value.released)) && httpsUrl(value.source) &&
    (value.verified_green === undefined || (Array.isArray(value.verified_green) &&
      value.verified_green.every((field) => field === "key_exchange" || field === "signatures")))
}

function isGroup(value: unknown): value is Group {
  return isRecord(value) && catalogKey(value.target) && nonEmpty(value.name) && catalogKey(value.current) &&
    Array.isArray(value.releases) && value.releases.length > 0 && value.releases.every(isRelease) &&
    value.releases.some(({ entry }) => entry === value.current) &&
    new Set(value.releases.map(({ entry }) => entry)).size === value.releases.length
}

function versionNote(entry: Entry, release: Release): VersionNote {
  return {
    version: release.version, released: release.released, source: release.source,
    key_exchange: entry.key_exchange, signatures: entry.signatures, summary: entry.summary,
    ...(entry.scopes && { scopes: entry.scopes, headline_scope: entry.headline_scope }),
    ...(entry.scope_sources && { scope_sources: entry.scope_sources }),
    ...(entry.statements && { statements: entry.statements, statement_hosts: entry.statement_hosts }),
    ...(entry.docs_url && { docs_url: entry.docs_url }),
    ...(entry.console_url && { console_url: entry.console_url }),
    ...(entry.registry && { registry: entry.registry }),
    ...(entry.dependencies && { dependencies: entry.dependencies }),
    ...(entry.applicability && { applicability: entry.applicability }),
  }
}

function mergedEntry(group: Group, current: CatalogItem, releases: [CatalogItem, Release][], root: string): Entry {
  const { entry } = current
  const { dependency_assessment: _assessment, ...source } = entry
  const latest = releases.find(([, release]) => release.entry === group.current)?.[1]
  if (!latest) throw new Error(`${group.target}: no current release`)
  const ecosystem = group.target.slice(0, group.target.indexOf("/"))
  if (releases.some(([{ entry: old }]) => old.ecosystem !== ecosystem || old.parent !== entry.parent || old.kind !== entry.kind)) {
    throw new Error(`${group.target}: releases must share ecosystem, parent and product kind`)
  }
  const merged: Entry = {
    ...source, schema_version: 3, ecosystem, id: group.target.slice(ecosystem.length + 1), name: group.name,
    description: entry.description ?? null, description_source: entry.description_source ?? null,
    latest_known_version: entry.latest_known_version ?? latest.version,
    latest_known_version_source: entry.latest_known_version_source ?? latest.source,
    latest_known_version_checked: entry.latest_known_version_checked ?? new Date().toISOString().slice(0, 10),
    status_changed: entry.status_changed ?? statusChanged(root, current),
    applicability: entry.applicability ?? {
      value: "applicable", reason_code: "direct",
      reason: "The product has documented network or public-key operations.",
    },
    aliases: [...new Set(releases.flatMap(([item]) => [entryKey(item.entry), ...(item.entry.aliases ?? [])]))]
      .filter((alias) => alias !== group.target).sort(),
    versions: releases.flatMap(([{ entry }, release]) => [...(entry.versions ?? []), versionNote(entry, release)]),
  }
  for (const field of ["key_exchange", "signatures"] as const) {
    if (merged[field].status !== "pq-default") continue
    const candidates = releases.flatMap(([item, release]) => {
      const evidence = item.entry[field]
      const since = evidence.since_version ?? (release.verified_green?.includes(field) ? release.version : null)
      return evidence.status === "pq-default" && since && evidence.sources.some(({ quote }) => quote)
        ? [{ ...evidence, since_version: since }] : []
    })
    const earliest = candidates.toSorted((a, b) =>
      compareVersions(a.since_version ?? "", b.since_version ?? "") ?? 0)[0]
    if (!earliest) continue
    const sources = [...merged[field].sources]
    for (const evidence of earliest.sources) {
      if (!sources.some(({ url, quote }) => url === evidence.url && quote === evidence.quote)) {
        const { id: _id, ...rest } = evidence
        sources.push(rest)
      }
    }
    merged[field] = { ...merged[field], since_version: earliest.since_version, sources }
  }
  return merged
}

export function mergeProducts(root: string, items: CatalogItem[], plan: string, apply: boolean) {
  const groups: unknown = JSON.parse(readFileSync(plan, "utf8"))
  if (!Array.isArray(groups) || !groups.length || !groups.every(isGroup)) {
    throw new Error("Expected a merge plan with targets, names, current release keys and sourced versions.")
  }
  const byKey = new Map(items.map((item) => [entryKey(item.entry), item]))
  const removed = new Set<string>()
  const replacements = new Map<string, CatalogItem & { text: string }>()
  for (const group of groups) {
    const current = byKey.get(group.current)
    if (!current) throw new Error(`${group.target}: missing current entry ${group.current}`)
    const releases = group.releases.map((release): [CatalogItem, Release] => {
      const item = byKey.get(release.entry)
      if (!item || removed.has(item.path)) throw new Error(`${release.entry}: missing or repeated release`)
      removed.add(item.path)
      return [item, release]
    })
    const currentTarget = byKey.get(group.target)
    if (currentTarget && !releases.some(([item]) => item === currentTarget)) {
      throw new Error(`${group.target}: canonical entry already exists outside the group`)
    }
    const entry = mergedEntry(group, current, releases, root)
    const path = entryFile(entry)
    if (replacements.has(path)) throw new Error(`${path}: repeated merge target`)
    const credits = entry.list_credits ? `\n\n${renderListCredits(entry.list_credits)}` : ""
    const statements = entry.statements?.length ? `\n\n${renderStatements(entry.statements)}` : ""
    const yaml = stringify(entry, { aliasDuplicateObjects: false, lineWidth: 0 })
    const text = `---\n${yaml}---\n\n${entry.summary}${credits}${statements}\n`
    parseEntry(text)
    replacements.set(path, { entry, path, text })
  }
  const problems = validateRelationships([
    ...items.filter(({ path }) => !removed.has(path)), ...replacements.values(),
  ])
  if (problems.length) throw new Error(problems.join("\n"))
  const deletes = [...removed].filter((path) => !replacements.has(path)).sort()
  if (apply) {
    for (const { path, text } of replacements.values()) {
      const destination = join(root, path)
      mkdirSync(dirname(destination), { recursive: true })
      writeFileSync(destination, text)
    }
    for (const path of deletes) unlinkSync(join(root, path))
  }
  return { written: [...replacements.keys()].sort(), removed: deletes }
}
