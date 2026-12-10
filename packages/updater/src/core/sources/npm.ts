import { isRecord } from "../../../../../scripts/schema"
import { dependency, sortedDependencies, sourceMetadata, type DependencySource } from "./metadata"
import { matchPackage, record, release, type ReleaseSource } from "./release"

const base = (name: string) => `https://registry.npmjs.org/${encodeURIComponent(name)}`

export const npmLatest: ReleaseSource = (client, name) => client.get(
  `${base(name)}/latest`,
  (body) => {
    const row = record(JSON.parse(body))
    matchPackage("npm", name, row.name)
    const scripts = isRecord(row.scripts) ? row.scripts : {}
    const installScript = row.hasInstallScript === true ||
      ["preinstall", "install", "postinstall"].some((key) => typeof scripts[key] === "string" && scripts[key].trim())
    return release(row.version, { ...sourceMetadata(row.description, row.keywords,
      isRecord(row.repository) ? row.repository.url : row.repository), installScript })
  },
)

export const npmDependencies: DependencySource = (client, name, version) => {
  const url = `${base(name)}/${encodeURIComponent(version)}`
  return client.get(url, (body) => {
    const row = record(JSON.parse(body))
    matchPackage("npm", name, row.name)
    if (row.version !== version) throw new Error("Metadata does not match the requested npm version")
    const optional = row.optionalDependencies === undefined ? {} : record(row.optionalDependencies)
    const runtime = row.dependencies === undefined ? {} : record(row.dependencies)
    const peers = row.peerDependencies === undefined ? {} : record(row.peerDependencies)
    function edge(dependencyName: string, constraint: unknown, possible: boolean) {
      const aliased = typeof constraint === "string" ? /^npm:((?:@[^/]+\/)?[^@]+)(?:@|$)/.exec(constraint)?.[1] : null
      return dependency("npm", aliased ?? dependencyName, constraint, url, possible)
    }
    return sortedDependencies([
      ...Object.entries(runtime).filter(([key]) => !Object.hasOwn(optional, key)).map(([key, value]) => edge(key, value, false)),
      ...Object.entries(optional).map(([key, value]) => edge(key, value, true)),
      ...Object.entries(peers).filter(([key]) => !Object.hasOwn(runtime, key) && !Object.hasOwn(optional, key))
        .map(([key, value]) => edge(key, value, true)),
    ])
  })
}
