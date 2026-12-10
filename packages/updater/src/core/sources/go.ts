import { isCatalogId } from "../../../../../scripts/identity"
import { isRecord } from "../../../../../scripts/schema"
import { dependency, sortedDependencies, sourceMetadata, type DependencySource } from "./metadata"
import { record, release, type ReleaseSource } from "./release"

function goEscape(part: string) {
  return part.replace(/[A-Z]/g, (letter) => `!${letter.toLowerCase()}`)
}

export function goModuleUrl(name: string) {
  if (!isCatalogId(name, "go") || !/^[a-z0-9.-]+\.[a-z0-9-]+\//i.test(name)) {
    throw new Error(`Invalid Go module path: ${name}`)
  }
  return `https://proxy.golang.org/${name.split("/").map(goEscape).join("/")}`
}

export const goLatest: ReleaseSource = (client, name) => client.get(
  `${goModuleUrl(name)}/@latest`,
  (body) => {
    const row = record(JSON.parse(body))
    return release(row.Version, sourceMetadata(undefined, undefined, isRecord(row.Origin) ? row.Origin.URL : undefined))
  },
)

export const goDependencies: DependencySource = (client, name, version) => {
  const url = `${goModuleUrl(name)}/@v/${encodeURIComponent(goEscape(version))}.mod`
  return client.get(url, (body) => {
    const module = /^module[ \t]+(?:"([^"\n]+)"|([^\s"]+))/m.exec(body)
    if ((module?.[1] ?? module?.[2]) !== name) throw new Error("Manifest does not match the requested Go module")
    const requirements = [
      ...[...body.matchAll(/^require[ \t]+\([^\S\r\n]*\r?\n([\s\S]*?)^[ \t]*\)/gm)].flatMap((block) => (block[1] ?? "").split(/\r?\n/)),
      ...[...body.matchAll(/^require[ \t]+(?![ \t]*\()([^\r\n]+)$/gm)].map((line) => line[1] ?? ""),
    ]
    return sortedDependencies(requirements.flatMap((line) => {
      const request = line.trim()
      if (!request || request.startsWith("//") || /\/\/\s*indirect\b/.test(request)) return []
      const match = /^(?:"([^"\n]+)"|([^\s"]+))\s+(v\S+)/.exec(request)
      if (!match) throw new Error("Unrecognized Go module requirement")
      return [dependency("go", match[1] ?? match[2], match[3], url)]
    }))
  }, "text/plain")
}
