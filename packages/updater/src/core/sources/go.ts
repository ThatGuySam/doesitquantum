import { isRecord } from "../../../../../scripts/schema"
import { isGoModulePath } from "../map"
import { dependency, sortedDependencies, sourceMetadata, type DependencySource } from "./metadata"
import { record, release, type ReleaseSource } from "./release"

function goEscape(part: string) {
  return part.replace(/[A-Z]/g, (letter) => `!${letter.toLowerCase()}`)
}

export function goModuleUrl(name: string) {
  if (!isGoModulePath(name)) {
    throw new Error(`Invalid Go module path: ${name}`)
  }
  return `https://proxy.golang.org/${name.split("/").map(goEscape).join("/")}`
}

// The ssh package ships with x/crypto. Its registry identity stays distinct.
const sshPackage = "golang.org/x/crypto/ssh"

export const goLatest: ReleaseSource = async (client, requested) => {
  const name = requested === sshPackage ? "golang.org/x/crypto" : requested
  const latest = await client.get(
    `${goModuleUrl(name)}/@latest`,
    (body) => {
      const row = record(JSON.parse(body))
      return release(row.Version, sourceMetadata(undefined, undefined, isRecord(row.Origin) ? row.Origin.URL : undefined))
    },
  )
  if ("error" in latest || latest.value.skipped) return latest
  const manifest = await client.get(manifestUrl(name, latest.value.version), (body) => checkModule(body, name), "text/plain")
  if ("error" in manifest) return manifest
  return { ...latest, relatedEvidence: [manifest.evidence] }
}

function manifestUrl(name: string, version: string): string {
  return `${goModuleUrl(name)}/@v/${encodeURIComponent(goEscape(version))}.mod`
}

function checkModule(body: string, name: string) {
  const module = /^module[ \t]+(?:"([^"\n]+)"|([^\s"]+))/m.exec(body)
  if (!matchesModule(module?.[1] ?? module?.[2], name)) throw new Error("Manifest does not match the requested Go module")
  return body
}

function matchesModule(declared: string | undefined, requested: string): boolean {
  if (declared === requested) return true
  if (!declared?.startsWith("github.com/") || !requested.startsWith("github.com/")) return false
  // GitHub folds owner and repository names. Go module subdirectories keep their case.
  const [, owner, repo, ...directory] = declared.split("/")
  const [, expectedOwner, expectedRepo, ...expectedDirectory] = requested.split("/")
  return owner?.toLowerCase() === expectedOwner?.toLowerCase() && repo?.toLowerCase() === expectedRepo?.toLowerCase() &&
    directory.join("/") === expectedDirectory.join("/")
}

export const goDependencies: DependencySource = (client, name, version) => {
  if (name === sshPackage) {
    return Promise.reject(new Error("Go module requirements do not identify one package's dependencies"))
  }
  const url = manifestUrl(name, version)
  return client.get(url, (body) => {
    checkModule(body, name)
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
