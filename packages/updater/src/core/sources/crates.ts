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
  return sortedDependencies(row.deps.map(record).flatMap((dep) => {
    const runtime = dep.kind === null || dep.kind === "normal"
    if (!runtime && dep.kind !== "build" && dep.kind !== "dev") return []
    const edge = dependency("crates", dep.package ?? dep.name, dep.req, url,
      !runtime || dep.optional === true || Boolean(dep.target))
    return [{ ...edge, phase: runtime ? "runtime" : "build" }]
  }))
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
