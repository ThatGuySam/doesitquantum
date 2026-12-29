import type { DirectDependency } from "../../../../../scripts/product"
import { nonEmpty } from "../../../../../scripts/schema"
import type { HttpClient } from "../http"
import { compareVersions } from "../version"
import { dependency, sortedDependencies, type DependencySource } from "./metadata"
import { matchPackage, record, release, type Release, type ReleaseSource } from "./release"

export function sparseCrateUrl(name: string): string {
  if (!/^[a-z0-9][a-z0-9_-]*$/i.test(name)) throw new Error(`Invalid crate name: ${name}`)
  const key = name.toLowerCase()
  const prefix = key.length >= 4 ? `${key.slice(0, 2)}/${key.slice(2, 4)}` : key.length === 3 ? `3/${key[0]}` : key.length
  return `https://index.crates.io/${prefix}/${key}`
}

function indexRows(name: string, body: string) {
  return body.trim().split("\n").map((line) => {
    const row = record(JSON.parse(line))
    matchPackage("crates", name, row.name)
    if (typeof row.yanked !== "boolean") throw new Error("Missing yank status in sparse index")
    return row
  })
}

function crateEdges(row: Record<string, unknown>, url: string) {
  if (!Array.isArray(row.deps)) throw new Error("Sparse index is missing dependencies")
  const groups = new Map<string, { edge: DirectDependency; runtime: Set<string | null>; build: Set<string | null> }>()
  for (const dep of row.deps.map(record)) {
    const runtime = dep.kind === null || dep.kind === "normal"
    if (!runtime && dep.kind !== "build" && dep.kind !== "dev") continue
    const selector = dep.target ?? null
    if (selector !== null && !nonEmpty(selector)) throw new Error("Invalid Cargo target selector")
    const edge = dependency("crates", dep.package ?? dep.name, dep.req, url,
      !runtime || dep.optional === true || selector !== null)
    const key = JSON.stringify([edge.target, edge.constraint, edge.usage])
    const group = groups.get(key) ?? { edge, runtime: new Set<string | null>(), build: new Set<string | null>() }
    group[runtime ? "runtime" : "build"].add(selector)
    groups.set(key, group)
  }
  // Combine phases only when both apply to the same set of compilation targets.
  // Feature lists do not establish an additional package or version constraint.
  const edges: DirectDependency[] = []
  for (const { edge, runtime, build } of groups.values()) {
    if (runtime.size === build.size && [...runtime].every((selector) => build.has(selector))) {
      edges.push({ ...edge, phase: "both" })
    } else {
      if (runtime.size) edges.push({ ...edge, phase: "runtime" })
      if (build.size) edges.push({ ...edge, phase: "build" })
    }
  }
  return sortedDependencies(edges)
}

// Discovery alone needs the publisher description. A downloads page can
// lose its row as the ranking changes, even for a previously recorded release.
export function crateDescription(client: HttpClient, name: string, version: string) {
  const url = `https://crates.io/api/v1/crates/${encodeURIComponent(name)}/${encodeURIComponent(version)}`
  return client.get(url, (body) => {
    const item = record(record(JSON.parse(body)).version)
    matchPackage("crates", name, item.crate)
    if (item.num !== version || item.yanked !== false) throw new Error("Expected the selected non-yanked crate release")
    return nonEmpty(item.description) ? item.description.trim() : undefined
  })
}

export const cratesLatest: ReleaseSource = (client, name, withDependencies) => {
  const url = sparseCrateUrl(name)
  return client.get(url, (body): Release => {
    let latest: { version: string; row: Record<string, unknown> } | undefined
    let prerelease: string | null = null
    for (const row of indexRows(name, body)) {
      if (row.yanked) continue
      const candidate = release(row.vers)
      if (candidate.skipped) {
        prerelease = candidate.version
        continue
      }
      if (!latest || (compareVersions(candidate.version, latest.version) ?? 0) > 0) latest = { version: candidate.version, row }
    }
    if (latest) return { version: latest.version, ...(withDependencies ? { dependencies: crateEdges(latest.row, url) } : {}) }
    return prerelease ? { version: prerelease, skipped: "prerelease" } : { version: null, skipped: "yanked" }
  }, "text/plain, application/json")
}

export const cratesDependencies: DependencySource = (client, name, version) => {
  const url = sparseCrateUrl(name)
  return client.get(url, (body) => {
    const row = indexRows(name, body).find(({ vers }) => vers === version)
    if (!row) throw new Error("Requested version is missing from the sparse index")
    return crateEdges(row, url)
  }, "text/plain, application/json")
}
