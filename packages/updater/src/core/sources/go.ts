import { isRecord } from "../../../../../scripts/schema"
import { isGoModulePath } from "../map"
import { compareText } from "../types"
import { compareVersions } from "../version"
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

const MISMATCH = "Manifest does not match the requested Go module"
const LEGACY_SCAN_LIMIT = 32
const stableTag = /^v(?:0|[1-9]\d*)(?:\.(?:0|[1-9]\d*)){2}(?:\+incompatible)?$/

// A rename stays in the daily error report. The bounded lookup only adds context for a reviewer.
export const goLatest: ReleaseSource = async (client, requested, withDependencies) => {
  const name = requested === sshPackage ? "golang.org/x/crypto" : requested
  const latest = await client.get(
    `${goModuleUrl(name)}/@latest`,
    (body) => {
      const row = record(JSON.parse(body))
      const candidate = release(row.Version, sourceMetadata(undefined, undefined, isRecord(row.Origin) ? row.Origin.URL : undefined))
      if (!candidate.skipped && !stableTag.test(candidate.version)) throw new Error("Expected a canonical Go release tag")
      return candidate
    },
  )
  if ("error" in latest || latest.value.skipped) return latest
  const url = manifestUrl(name, latest.value.version)
  const manifest = await client.get(url, (body) => {
    const declared = declaredModule(body)
    const dependencies = withDependencies && name === requested && matchesModule(declared, name)
      ? requirements(body, url) : undefined
    return { declared, dependencies }
  }, "text/plain")
  if ("error" in manifest) return manifest
  const { declared: successor, dependencies } = manifest.value
  if (matchesModule(successor, name)) {
    // Discovery already has the exact release manifest. Use it for both the identity check and the dependency edges.
    if (dependencies) latest.value.dependencies = dependencies
    return { ...latest, relatedEvidence: [manifest.evidence] }
  }
  const strict = { error: { host: new URL(manifest.evidence.url).hostname, url: manifest.evidence.url, status: 200, message: MISMATCH } }
  // Do not walk release history during discovery or for the mapped ssh subpackage.
  if (withDependencies || name !== requested || !successor || !isGoModulePath(successor)) return strict
  const list = await client.get(`${goModuleUrl(name)}/@v/list`, (body) => body.split(/\s+/).filter(Boolean), "text/plain")
  if ("error" in list) return strict
  // Only releases below the rejected @latest qualify, so the named release never passes what the proxy resolves.
  const rejected = latest.value.version
  const eligible = [...new Set(list.value)]
    .filter((version) => stableTag.test(version) && (compareVersions(version, rejected) ?? 0) < 0)
    .sort((a, b) => (compareVersions(b, a) ?? 0) || compareText(b, a))
  const candidates = eligible.slice(0, LEGACY_SCAN_LIMIT)
  const suffix = eligible.length > candidates.length ? `; checked ${candidates.length} of ${eligible.length}, scan truncated` : ""
  for (const version of candidates) {
    const legacy = await client.get(manifestUrl(name, version), declaredModule, "text/plain")
    if ("error" in legacy || !legacy.value || !isGoModulePath(legacy.value)) return strict
    if (!matchesModule(legacy.value, name)) continue
    return { error: { ...strict.error,
      message: `${MISMATCH}: @latest ${rejected} declares ${successor}; the newest stable release below @latest declaring ${name} is ${version}; review the rename before changing the catalog` } }
  }
  return { error: { ...strict.error,
    message: `${MISMATCH}: @latest ${rejected} declares ${successor} and none of the ${candidates.length} stable releases checked below it declares ${name}${suffix}` } }
}

function manifestUrl(name: string, version: string): string {
  return `${goModuleUrl(name)}/@v/${encodeURIComponent(goEscape(version))}.mod`
}

function declaredModule(body: string): string | undefined {
  const directives = body.split(/\r?\n/).filter((line) => /^[ \t]*module(?:\s|$)/.test(line))
  if (directives.length !== 1) return
  const match = /^module[ \t]+(?:"([^"]+)"|([^\s"]+))$/.exec(directives[0]!.split("//")[0]!.trim())
  return match?.[1] ?? match?.[2]
}

function matchesModule(declared: string | undefined, requested: string): boolean {
  if (declared === requested) return true
  if (!declared?.startsWith("github.com/") || !requested.startsWith("github.com/") || !isGoModulePath(declared)) return false
  // GitHub folds owner and repository names. Go module subdirectories keep their case.
  const [, owner, repo, ...directory] = declared.split("/")
  const [, expectedOwner, expectedRepo, ...expectedDirectory] = requested.split("/")
  return owner?.toLowerCase() === expectedOwner?.toLowerCase() && repo?.toLowerCase() === expectedRepo?.toLowerCase() &&
    directory.join("/") === expectedDirectory.join("/")
}

function requirements(body: string, url: string) {
  const edges = []
  let block = false
  for (const raw of body.split(/\r?\n/)) {
    const [content, comment] = raw.split("//", 2)
    const line = content!.trim()
    if (!line) continue
    if (!block && !/^require(?:\s|\(|$)/.test(line)) continue
    if (!block && /^require\s*\($/.test(line)) {
      block = true
      continue
    }
    if (block && line === ")") {
      block = false
      continue
    }
    const request = block ? line : line.replace(/^require\s+/, "")
    const match = /^(?:"([^"]+)"|([^\s"]+))\s+(v\d\S*)$/.exec(request)
    if (!match) throw new Error("Unrecognized Go module requirement")
    if (!/^\s*indirect\b/.test(comment ?? "")) edges.push(dependency("go", match[1] ?? match[2], match[3], url))
  }
  if (block) throw new Error("Incomplete Go module require block")
  return sortedDependencies(edges)
}

export const goDependencies: DependencySource = (client, name, version) => {
  if (name === sshPackage) {
    return Promise.reject(new Error("Go module requirements do not identify one package's dependencies"))
  }
  const url = manifestUrl(name, version)
  return client.get(url, (body) => {
    if (!matchesModule(declaredModule(body), name)) throw new Error(MISMATCH)
    return requirements(body, url)
  }, "text/plain")
}
