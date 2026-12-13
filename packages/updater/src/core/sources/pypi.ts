import { isRecord } from "../../../../../scripts/schema"
import { dependency, sortedDependencies, sourceMetadata, type DependencySource } from "./metadata"
import { matchPackage, record, release, type ReleaseSource } from "./release"

const base = (name: string) => `https://pypi.org/pypi/${encodeURIComponent(name)}`

export const pypiLatest: ReleaseSource = (client, name) => client.get(
  `${base(name)}/json`,
  (body) => {
    const data = record(JSON.parse(body))
    const info = record(data.info)
    matchPackage("pypi", name, info.name)
    const upstream = isRecord(info.project_urls) ? Object.entries(info.project_urls).find(([label]) =>
      /^(?:source(?: code| repository)?|repository|github|gitlab|vcs)$/i.test(label))?.[1] : undefined
    const candidate = release(info.version, sourceMetadata(info.summary, info.keywords, upstream))
    if (candidate.skipped) return candidate
    if (!Array.isArray(data.urls)) throw new Error("Project metadata is missing its release files")
    if (!data.urls.some((file) => isRecord(file) && file.yanked === false)) {
      return { version: candidate.version, skipped: "yanked" }
    }
    return candidate
  },
  // Project JSON includes every historical wheel. Keep the larger ceiling
  // confined to this endpoint. Individual releases use the default limit.
  "application/json", undefined, 16_000_000,
)

export const pypiDependencies: DependencySource = (client, name, version) => {
  const url = `${base(name)}/${encodeURIComponent(version)}/json`
  return client.get(url, (body) => {
    const info = record(record(JSON.parse(body)).info)
    matchPackage("pypi", name, info.name)
    if (info.version !== version) throw new Error("Metadata does not match the requested PyPI version")
    if (info.requires_dist === null) return []
    if (!Array.isArray(info.requires_dist)) throw new Error("Project is missing requires_dist metadata")
    return sortedDependencies(info.requires_dist.map((raw: unknown) => {
      const requirement = typeof raw === "string" ? /^([a-z\d][a-z\d._-]*)(.*)$/i.exec(raw.trim()) : null
      if (!requirement?.[1]) throw new Error("Unrecognized PyPI requirement")
      const constraint = requirement[2]?.trim() || "*"
      const marker = constraint.slice(constraint.indexOf(";") + 1)
      return dependency("pypi", requirement[1].replace(/[-_.]+/g, "-"), constraint, url,
        constraint.includes(";") && /\bextra\b/.test(marker))
    }))
  })
}
