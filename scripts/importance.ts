import { entryKey } from "./markdown"
import type { Entry } from "./schema"

export const PACKAGE_ECOSYSTEMS = ["crates", "go", "npm", "pypi", "rubygems"] as const
export const PACKAGE_REGISTRY_MINIMUM = 20
const packages = new Set<string>(PACKAGE_ECOSYSTEMS)
type Rank = { rank: number; name?: string; track_id?: string; id?: string | number; bundle_id?: string; package_id?: string; coordinate?: string }
export type RankingSnapshot = { path: string; items: Rank[] }
export type Criticality = { key: string; tier: 0.5; reason: string }
export type ImportanceInput = { snapshots?: RankingSnapshot[]; criticality?: Criticality[] }
export type Importance = { pop: number; deps: number; crit: number; score: number }

function ranking(input: RankingSnapshot[]): Map<string, number> {
  const latest = new Map<string, RankingSnapshot>()
  for (const snapshot of input.toSorted((a, b) => a.path.localeCompare(b.path, "en"))) {
    latest.set(snapshot.path.replace(/\/[^/]+$/, ""), snapshot)
  }
  const ranks = new Map<string, number>()
  for (const [group, snapshot] of latest) {
    const [type, name] = group.replace(/^lists\//, "").split("/")
    if (type === "app-store" && name !== "ios-top-free-us") continue
    const coordinate = type === "registries" ? name : new Map([["app-store", "app-store"], ["play", "play"], ["winget", "microsoft-store"]]).get(type!)
    if (!coordinate) continue
    for (const row of snapshot.items) {
      if (!Number.isInteger(row.rank) || row.rank < 1 || row.rank > snapshot.items.length) continue
      const percentile = 1 - (row.rank - 1) / snapshot.items.length
      for (const id of [row.name, row.track_id, row.id, row.bundle_id, row.package_id, row.coordinate]) {
        if (id === undefined || id === "") continue
        const key = `${coordinate}/${id}`.toLowerCase()
        ranks.set(key, Math.max(percentile, ranks.get(key) ?? 0))
      }
    }
  }
  return ranks
}

function reverseReach(entries: Entry[]): Map<string, number> {
  const keys = new Set(entries.map(entryKey))
  const reverse = new Map<string, [string, number][]>()
  for (const entry of entries) {
    for (const edge of entry.dependencies ?? []) {
      if (!keys.has(edge.target) || edge.basis === "fingerprint-matched") continue
      const parents = reverse.get(edge.target) ?? []
      parents.push([entryKey(entry), edge.basis === "inferred" ? 0.5 : 1])
      reverse.set(edge.target, parents)
    }
  }
  const reach = new Map<string, number>()
  for (const key of keys) {
    let frontier = new Map([[key, 1]])
    const reached = new Map(frontier)
    for (let depth = 0; depth < 3 && frontier.size; depth++) {
      const next = new Map<string, number>()
      for (const [target, pathWeight] of frontier) {
        for (const [parent, edgeWeight] of reverse.get(target) ?? []) {
          const weight = Math.min(pathWeight, edgeWeight)
          if (weight <= (reached.get(parent) ?? 0)) continue
          reached.set(parent, weight)
          next.set(parent, weight)
        }
      }
      frontier = next
    }
    reached.delete(key)
    reach.set(key, [...reached.values()].reduce((sum, weight) => sum + weight, 0))
  }
  return reach
}

function popularityKeys(entry: Entry): string[] {
  const keys = [entryKey(entry)]
  if (entry.registry) keys.push(entry.registry)
  for (const { store, id } of entry.distributions ?? []) {
    keys.push(`${store}/${id}`)
  }
  return keys
}

function criticality(entry: Entry, reviewed: Set<string>): number {
  if (entry.ecosystem === "tool" || entry.ecosystem === "vpn" || entry.ecosystem === "docker-images" ||
    ["runtime", "os", "server"].includes(entry.kind) ||
    (entry.kind === "cloud-service" && entry.parent === null) ||
    (entry.kind === "package" && entry.applicability?.reason_code === "direct")) return 1
  return reviewed.has(entryKey(entry)) ? 0.5 : 0
}

export function scoreImportance(entries: Entry[], input: ImportanceInput = {}): Map<string, Importance> {
  const ranks = ranking(input.snapshots ?? [])
  const reach = reverseReach(entries)
  const maxReach = Math.max(0, ...reach.values())
  const reviewed = new Set((input.criticality ?? []).map(({ key }) => key))
  return new Map(entries.map((entry) => {
    const key = entryKey(entry)
    const pop = Math.max(...popularityKeys(entry).map((id) => ranks.get(id.toLowerCase()) ?? 0))
    const deps = maxReach ? Math.log2(1 + (reach.get(key) ?? 0)) / Math.log2(1 + maxReach) : 0
    const crit = criticality(entry, reviewed)
    return [key, { pop, deps, crit, score: 0.45 * pop + 0.35 * deps + 0.20 * crit }]
  }))
}

export function selectPackages(entries: Entry[], scores: Map<string, Importance>): Set<string> {
  const sorted = entries.filter(({ ecosystem }) => packages.has(ecosystem)).map(entryKey)
    .toSorted((a, b) => scores.get(b)!.score - scores.get(a)!.score || a.localeCompare(b, "en"))
  const ecosystem = (key: string) => key.slice(0, key.indexOf("/"))
  const groups = Map.groupBy(sorted, ecosystem)
  const chosen = new Set([...groups.values()].flatMap((keys) => keys.slice(0, PACKAGE_REGISTRY_MINIMUM)))
  const counts = new Map([...groups].map(([name, keys]) => [name, Math.min(keys.length, PACKAGE_REGISTRY_MINIMUM)]))
  for (const key of sorted) {
    if (chosen.size >= 200) break
    const group = ecosystem(key)
    const count = counts.get(group) ?? 0
    if (count >= 60 || chosen.has(key)) continue
    chosen.add(key)
    counts.set(group, count + 1)
  }
  return chosen
}
