import { httpsUrl, isRecord, utcTimestamp } from "../../../../../scripts/schema"
import type { HttpClient, SourceResult } from "../http"
import { isGoModulePath } from "../map"
import { compareText } from "../types"
import { compareVersions } from "../version"
import { dependency, sortedDependencies, sourceMetadata, type DependencySource } from "./metadata"
import { record, release, type Release } from "./release"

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

// Only the no-prior-tag Go form. Pseudo-versions derived from release or prerelease tags stay out.
function untagged(version: string | null | undefined) {
  const match = version && /^v(0|[1-9]\d*)\.0\.0-(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)-([a-f0-9]{12})$/.exec(version)
  if (!match) return
  const [, major, year, month, day, hour, minute, second, revision] = match
  const time = `${year}-${month}-${day}T${hour}:${minute}:${second}`
  if (!utcTimestamp(time + ".000Z") || revision === "000000000000") return
  return { major, revision: revision!, time: time + "Z" }
}

function moduleMajor(name: string) {
  if (name.startsWith("gopkg.in/")) return /\.v(0|[1-9]\d*)(?:-unstable)?$/.exec(name)?.[1]
  return /\/v([2-9]|[1-9]\d+)$/.exec(name)?.[1] ?? "0"
}

export function compareGoVersions(version: string, current: string | null) {
  const before = untagged(current)
  const after = untagged(version)
  if (!before && !after) return current === null ? 1 : compareVersions(version, current)
  if (!before || !after || before.major !== after.major) return null
  // The same revision cannot have two timestamps. Distinct commits in one second have no ordering.
  if ((before.time === after.time) !== (before.revision === after.revision)) return null
  return compareText(after.time, before.time)
}

type Tracking = { current: string | null | undefined; date: string }

// A rename stays in the daily error report. The bounded lookup only adds context for a reviewer.
export async function goLatest(client: HttpClient, requested: string, mode?: boolean | Tracking): Promise<SourceResult<Release>> {
  const withDependencies = mode === true
  const name = requested === sshPackage ? "golang.org/x/crypto" : requested
  const latest = await client.get(
    `${goModuleUrl(name)}/@latest`,
    (body): Release => {
      const row = record(JSON.parse(body))
      const origin = isRecord(row.Origin) ? row.Origin : undefined
      const metadata = sourceMetadata(undefined, undefined, origin?.URL)
      const candidate = release(row.Version, metadata)
      // Only a catalog update with an explicit existing pin can continue an untagged series.
      if (candidate.skipped && candidate.version && typeof mode === "object" && requested === name) {
        const current = untagged(mode.current)
        const next = untagged(candidate.version)
        if (!current || !next || current.major !== next.major || next.major !== moduleMajor(name)) return candidate
        if (row.Time !== next.time || next.time.slice(0, 10) > mode.date ||
          origin?.VCS !== "git" || !httpsUrl(origin.URL) || typeof origin.Hash !== "string" ||
          !/^[a-f0-9]{40}$/.test(origin.Hash) || !origin.Hash.startsWith(next.revision) ||
          (typeof origin.Ref === "string" && origin.Ref.startsWith("refs/tags/"))) {
          throw new Error("Go pseudo-version requires matching proxy commit time and Git origin")
        }
        return { version: candidate.version, ...metadata }
      }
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
  if (withDependencies || name !== requested || untagged(latest.value.version) || !successor || !isGoModulePath(successor)) return strict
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
