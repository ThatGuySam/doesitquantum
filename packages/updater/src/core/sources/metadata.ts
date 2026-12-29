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
    // A shared version range does not make two observations interchangeable.
    const key = JSON.stringify([edge.target, edge.constraint, edge.usage, edge.phase,
      edge.source, edge.basis, edge.relationship, edge.scope])
    unique.set(key, edge)
  }
  return [...unique].sort(([left, a], [right, b]) => compareText(a.target, b.target) ||
    compareText(a.constraint, b.constraint) || compareText(b.usage, a.usage) || compareText(left, right))
    .map(([, edge]) => edge)
}
