import { HttpClient } from "../http"
import { containingGoModule, isGoModulePath } from "../map"
import { goLatest } from "../sources/go"
import { compareText, type CatalogInput, type RunDeps, type SourceError } from "../types"
import { catalogKey, type VersionNote } from "../../../../../scripts/product"

function branches(catalog: CatalogInput[]) {
  const owners = new Map<string, Set<string>>()
  const archived = new Map<string, VersionNote[]>()
  const requests = new Map<string, Map<string, Set<string>>>()
  for (const { key, entry } of catalog) {
    if (entry.ecosystem !== "go") continue
    const current = entry.registry ?? key
    const claim = (coordinate: string) => {
      const keys = owners.get(coordinate) ?? new Set()
      keys.add(key)
      owners.set(coordinate, keys)
    }
    claim(key)
    claim(current)
    for (const alias of entry.aliases ?? []) claim(alias)
    for (const note of entry.versions ?? []) {
      const { registry } = note
      if (!registry || registry === current || !registry.startsWith("go/")) continue
      claim(registry)
      if (entry.priority === "low") continue
      const versions = archived.get(registry) ?? []
      versions.push(note)
      archived.set(registry, versions)
    }
  }
  // Record declarations, never infer what was actually installed by a consumer.
  for (const { key, entry } of catalog) {
    if (entry.priority === "low") continue
    for (const { target, constraint, basis } of entry.dependencies ?? []) {
      if (!archived.has(target) || basis === "inferred" || basis === "fingerprint-matched") continue
      const pins = requests.get(target) ?? new Map<string, Set<string>>()
      const consumers = pins.get(constraint) ?? new Set()
      consumers.add(key)
      pins.set(constraint, consumers)
      requests.set(target, pins)
    }
  }
  return [...archived.keys()].sort(compareText).map((registry) => {
    const notes = archived.get(registry)!
    const keys = [...owners.get(registry)!].sort(compareText)
    const versions = notes.map(({ version }) => version).sort(compareText)
    const declarations = [...requests.get(registry) ?? []]
      .sort(([a], [b]) => compareText(a, b))
      .map(([constraint, consumers]) => ({
        constraint, consumers: consumers.size,
        recorded: keys.length === 1 && versions.filter((v) => v === constraint).length === 1,
      }))
    const name = registry.slice(3)
    const blocked = keys.length !== 1 || new Set(versions).size !== versions.length ? "ambiguous"
      : !isGoModulePath(name) || containingGoModule(name) ? "not a standalone module" : undefined
    return { details: { registry, keys, versions, declarations, ...(blocked && { blocked }) }, notes }
  })
}

export function goHistory(catalog: CatalogInput[], limit?: number) {
  const all = branches(catalog)
  return { total: all.length, modules: all.slice(0, limit).map(({ details }) => details) }
}

function requirements(notes: VersionNote["dependencies"]) {
  return [...new Set((notes ?? []).filter(({ basis }) => !basis || basis === "declared")
    .map(({ target, constraint }) => JSON.stringify([target, constraint])))].sort(compareText)
}

// The main updater owns only the primary registry. This check never proposes
// changing the active module, reassigning a route, or transferring its assessment.
export async function checkGoHistory(
  catalog: CatalogInput[], deps: RunDeps, options: { cursor?: string; limit?: number } = {},
) {
  const { limit = 25, cursor } = options
  if (!Number.isSafeInteger(limit) || limit < 1) throw new Error("Use --limit with a positive integer")
  if (cursor !== undefined && (!cursor.startsWith("go/") || !catalogKey(cursor)))
    throw new Error("Use --cursor with a Go catalog key")
  const client = new HttpClient(deps)
  const all = branches(catalog).filter(({ details }) => !cursor || compareText(details.registry, cursor) > 0)
  const batch = all.slice(0, limit)
  const errors: SourceError[] = []
  const results = []
  for (const { details, notes } of batch) {
    if (details.blocked) {
      results.push({ ...details, status: "blocked" })
      continue
    }
    const latest = await goLatest(client, details.registry.slice(3), true)
    if ("error" in latest) {
      errors.push(latest.error)
      results.push({ ...details, status: "unavailable", error: latest.error.message })
      continue
    }
    const evidence = [latest.evidence, ...latest.relatedEvidence ?? []]
    const { value } = latest
    if (value.skipped) {
      results.push({ ...details, status: "skipped", reason: value.skipped, evidence })
      continue
    }
    const note = notes.find(({ version }) => version === value.version)
    const observed = requirements(value.dependencies)
    const manifest = !note ? "release not recorded" : !note.dependencies ? "not recorded"
      : JSON.stringify(requirements(note.dependencies)) !== JSON.stringify(observed) ? "different"
      : !observed.length ? "no direct requirements reported" : "matches"
    results.push({ ...details, status: !note || manifest === "different" || (!note.dependencies && observed.length) ? "review" : "recorded",
      latest: value.version, manifest, requirements: observed.length, evidence })
  }
  return { results, errors, next_cursor: batch.length < all.length ? batch.at(-1)!.details.registry : null }
}
