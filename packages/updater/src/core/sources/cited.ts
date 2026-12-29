import type { Entry } from "../../../../../scripts/schema"
import type { HttpClient, SourceResult } from "../http"
import type { SourceError } from "../types"
import { compareVersions, isStableVersion } from "../version"
import { githubLatest, githubRepo } from "./github"
import { homebrewLatest } from "./homebrew"
import { record, release, type Release } from "./release"

export const CITED_ECOSYSTEMS = ["tool", "server", "runtime"] as const

const GO_DOWNLOADS = "https://go.dev/dl/?mode=json"
// Reviewed packages shipped with Go. A hostless path alone does not establish this.
const GO_STANDARD_PACKAGES = new Set(["net/http", "crypto/tls", "crypto/x509", "crypto/mlkem", "crypto/mldsa"])

type CitedTarget =
  | { kind: "github"; repo: string }
  | { kind: "homebrew"; category: "formula" | "cask"; token: string }
  | { kind: "chrome" | "go" | "node"; url: string }
  | { kind: "endoflife"; url: string; legacy: boolean; cycle: boolean }

export function citedTarget(entry: Entry): CitedTarget | null {
  if (entry.ecosystem === "go") {
    return entry.kind === "package" && GO_STANDARD_PACKAGES.has(entry.id) &&
      entry.registry === `go/${entry.id}` && entry.latest_known_version_source === GO_DOWNLOADS
      ? { kind: "go", url: GO_DOWNLOADS } : null
  }
  if (!CITED_ECOSYSTEMS.some((ecosystem) => ecosystem === entry.ecosystem)) return null
  let url: URL
  try {
    url = new URL(entry.latest_known_version_source ?? "")
  } catch {
    return null
  }
  if (url.protocol !== "https:" || url.username || url.password || url.port) return null

  const repo = githubRepo(url)
  if (repo) {
    // This citation covers the web, desktop and CLI releases in one repository.
    if (repo.toLowerCase() === "bitwarden/clients") return null
    return { kind: "github", repo }
  }
  if (url.hostname === "formulae.brew.sh") {
    const match = /^(?:\/api)?\/(formula|cask)\/([a-z\d][a-z\d@._+-]*?)(?:\.json)?\/?$/i.exec(url.pathname)
    const [, category, token] = match ?? []
    if ((category === "formula" || category === "cask") && token) return { kind: "homebrew", category, token }
  }
  if (url.hostname === "googlechromelabs.github.io" &&
    /^\/chrome-for-testing\/last-known-good-versions(?:-with-downloads)?\.json$/.test(url.pathname)) {
    return { kind: "chrome", url: url.origin + url.pathname }
  }
  if (url.hostname === "go.dev" && url.pathname === "/dl/" && url.searchParams.get("mode") === "json") {
    return { kind: "go", url: GO_DOWNLOADS }
  }
  if (url.hostname === "nodejs.org" && url.pathname === "/dist/index.json") {
    return { kind: "node", url: "https://nodejs.org/dist/index.json" }
  }
  if (url.hostname === "endoflife.date") {
    const legacy = /^\/api\/[a-z\d-]+(?:\/[a-z\d.-]+)?\.json$/.test(url.pathname)
    const v1 = /^\/api\/v1\/products\/[a-z\d-]+(\/releases\/[a-z\d.-]+)?\/$/.exec(url.pathname)
    if (legacy || v1) return { kind: "endoflife", url: url.origin + url.pathname, legacy, cycle: Boolean(v1?.[1]) }
  }
  return null
}

function rows(value: unknown) {
  if (!Array.isArray(value)) throw new Error("Expected a release list")
  return value.map(record)
}

function newest(values: unknown[]): Release {
  let version: string | null = null
  let prerelease: string | null = null
  for (const candidate of values) {
    if (typeof candidate !== "string") continue
    if (!isStableVersion(candidate)) {
      prerelease ??= candidate
      continue
    }
    if (version === null || (compareVersions(candidate, version) ?? 0) > 0) version = candidate
  }
  return version ? { version } : prerelease ? { version: prerelease, skipped: "prerelease" }
    : { version: null, skipped: "no stable release" }
}

function endOfLife(target: Extract<CitedTarget, { kind: "endoflife" }>, payload: unknown): Release {
  if (target.legacy) {
    const cycles = Array.isArray(payload) ? rows(payload) : [record(payload)]
    return newest(cycles.map(({ latest }) => latest))
  }
  const result = record(record(payload).result)
  const cycles = target.cycle ? [result] : rows(result.releases)
  return newest(cycles.map(({ latest }) => latest === null ? null : record(latest).name))
}

export async function citedLatest(client: HttpClient, target: CitedTarget, current: string | null, token?: string):
  Promise<{ observation: SourceResult<Release>; errors: SourceError[] }> {
  if (target.kind === "github") return githubLatest(client, target.repo, current, token)
  if (target.kind === "homebrew") return { observation: await homebrewLatest(client, target.category, target.token), errors: [] }
  const observation = await client.get(target.url, (body) => {
    const payload: unknown = JSON.parse(body)
    switch (target.kind) {
      case "chrome": return release(record(record(record(payload).channels).Stable).version)
      case "go": return newest(rows(payload).flatMap(({ stable, version }) =>
        stable === true && typeof version === "string" && /^go[1-9]\d{0,8}(?:\.(?:0|[1-9]\d{0,8})){2}$/.test(version)
          ? [version.slice(2)] : []))
      case "node": return newest(rows(payload).map(({ version }) => version))
      case "endoflife": return endOfLife(target, payload)
    }
  })
  return { observation, errors: [] }
}
