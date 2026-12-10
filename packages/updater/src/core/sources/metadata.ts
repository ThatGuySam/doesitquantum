import { catalogKey } from "../../../../../scripts/product"
import type { DirectDependency } from "../../../../../scripts/product"
import { httpsUrl, nonEmpty } from "../../../../../scripts/schema"
import type { HttpClient, SourceResult } from "../http"
import type { PackageEcosystem } from "../map"
import { compareText } from "../types"

export interface Metadata {
  description?: string
  keywords?: string[]
  upstream?: string
  installScript?: boolean
  dependencies?: DirectDependency[]
}

export type DependencySource = (client: HttpClient, name: string, version: string) => Promise<SourceResult<DirectDependency[]>>

export function sourceMetadata(description: unknown, keywords: unknown, upstream: unknown): Metadata {
  const url = typeof upstream === "string" ? upstream.replace(/^git\+/, "") : ""
  return {
    ...(nonEmpty(description) ? { description: description.trim() } : {}),
    keywords: Array.isArray(keywords) ? keywords.filter(nonEmpty) : nonEmpty(keywords) ? keywords.split(/[,\s]+/).filter(Boolean) : [],
    ...(httpsUrl(url) ? { upstream: url } : {}),
  }
}

export function dependency(
  ecosystem: PackageEcosystem, name: unknown, constraint: unknown, source: string, optional = false,
): DirectDependency {
  const target = `${ecosystem}/${typeof name === "string" && ecosystem !== "go" ? name.toLowerCase() : name}`
  if (!nonEmpty(name) || !catalogKey(target) || !nonEmpty(constraint)) throw new Error("Invalid registry dependency declaration")
  return { target, constraint, usage: optional ? "possible" : "runtime", source, basis: "declared" }
}

export function sortedDependencies(edges: DirectDependency[]): DirectDependency[] {
  const unique = new Map<string, DirectDependency>()
  for (const edge of edges) {
    const key = `${edge.target}\n${edge.constraint}`
    const previous = unique.get(key)
    const preferred = previous?.usage === "runtime" ? previous : edge
    const phase = previous?.phase && edge.phase && previous.phase !== edge.phase ? "both" : preferred.phase
    unique.set(key, phase ? { ...preferred, phase } : preferred)
  }
  return [...unique.values()].sort((a, b) => compareText(a.target, b.target) || compareText(a.constraint, b.constraint))
}
