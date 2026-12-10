import { dependency, sortedDependencies, sourceMetadata, type DependencySource } from "./metadata"
import { matchPackage, record, release, type ReleaseSource } from "./release"

export const rubygemsLatest: ReleaseSource = (client, name) => client.get(
  `https://rubygems.org/api/v1/gems/${encodeURIComponent(name)}.json`,
  (body) => {
    const row = record(JSON.parse(body))
    matchPackage("rubygems", name, row.name)
    return release(row.version, sourceMetadata(row.info, undefined, row.source_code_uri ?? row.homepage_uri))
  },
)

export const rubygemsDependencies: DependencySource = (client, name, version) => {
  const url = `https://rubygems.org/api/v2/rubygems/${encodeURIComponent(name)}/versions/${encodeURIComponent(version)}.json`
  return client.get(url, (body) => {
    const row = record(JSON.parse(body))
    matchPackage("rubygems", name, row.name)
    if (row.version !== version) throw new Error("Metadata does not match the requested gem version")
    const runtime = record(row.dependencies).runtime
    if (!Array.isArray(runtime)) throw new Error("Gem is missing runtime dependency metadata")
    return sortedDependencies(runtime.map(record).map((dep) => dependency("rubygems", dep.name, dep.requirements, url)))
  })
}
