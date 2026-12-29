import { calendarDate, type Entry } from "../../../../../scripts/schema"
import { HttpClient } from "../http"
import { isPackageEcosystem, packageCoordinate, type PackageEcosystem } from "../map"
import { citedLatest, citedTarget } from "../sources/cited"
import { githubVersionNumber } from "../sources/github"
import { compareGoVersions, goLatest } from "../sources/go"
import { registryLatest } from "../sources/registries"
import { compareText, type CatalogInput, type ChangelogNote, type Evidence, type RunDeps, type RunInput, type RunResult, type SetChange } from "../types"
import { compareVersions } from "../version"

const THIRTY_DAYS = 30 * 24 * 60 * 60 * 1000
const METHODS: Record<PackageEcosystem, string> = {
  npm: "npm-registry-latest", crates: "crates-sparse-index", pypi: "pypi-project-json",
  rubygems: "rubygems-gem-json", go: "go-proxy-latest",
}

function newerCheck(entry: Entry, date: string) {
  return entry.latest_known_version_checked && entry.latest_known_version_checked > date
    ? "newer version check already recorded" : undefined
}

export function versionChange(item: CatalogInput, version: string, date: string, method: string, evidence: Evidence, normalize = (value: string) => value): SetChange | string {
  const { entry, key, path } = item
  const newer = newerCheck(entry, date)
  if (newer) return newer
  const current = entry.latest_known_version ?? null
  const checked = entry.latest_known_version_checked ?? null
  const order = entry.ecosystem === "go" ? compareGoVersions(version, current)
    : current === null ? 1 : compareVersions(normalize(version), normalize(current))
  if (order === null || !Number.isFinite(order)) return "incomparable version"
  if (order < 0) return "downgrade"
  const expect = { latest_known_version: current, latest_known_version_checked: checked,
    ...(isPackageEcosystem(entry.ecosystem) && { registry: entry.registry ?? null }),
    latest_known_version_source: entry.latest_known_version_source ?? null }
  if (order === 0) {
    // Numeric comparison ignores prerelease suffixes and build identifiers.
    if (current === null || normalize(current) !== normalize(version)) return "incomparable version"
    if (checked && Date.parse(date) - Date.parse(checked) <= THIRTY_DAYS) return "same version"
    const fields = { latest_known_version_checked: date,
      ...(evidence.url !== entry.latest_known_version_source && { latest_known_version_source: evidence.url }) }
    return { op: "set", key, path, expect, fields, method, evidence: [evidence] }
  }
  const changelog: ChangelogNote = { type: "corrected", summary: `Record ${/^\d/.test(version) ? `v${version}` : version}.` }
  return {
    op: "set", key, path, expect,
    fields: { latest_known_version: version, latest_known_version_source: evidence.url, latest_known_version_checked: date },
    method, evidence: [evidence], changelog,
  }
}

export function versionTarget(entry: Entry) {
  if (entry.priority === "low") return null
  if (isPackageEcosystem(entry.ecosystem)) {
    const coordinate = packageCoordinate(entry)
    if (coordinate) return { kind: "registry" as const, ...coordinate }
  }
  return citedTarget(entry)
}

export async function updateVersions(input: RunInput<{ ecosystem?: string }>, deps: RunDeps): Promise<RunResult> {
  if (!calendarDate(input.date)) throw new Error("Expected a run date in YYYY-MM-DD format")
  const client = new HttpClient(deps)
  const ecosystem = input.options?.ecosystem
  const entries = input.catalog.flatMap((item) => {
    if ((ecosystem && item.entry.ecosystem !== ecosystem) || (input.cursor !== undefined && item.key <= input.cursor)) return []
    const target = versionTarget(item.entry)
    return target ? [{ item, target }] : []
  }).sort((a, b) => compareText(a.item.key, b.item.key))
  const batch = entries.slice(0, input.limit ?? entries.length)
  // Go and its standard packages share one official release list per sweep.
  let goReleases: ReturnType<typeof citedLatest> | undefined
  const results = await Promise.all(batch.map(async ({ item, target }) => {
    const newer = newerCheck(item.entry, input.date)
    if (newer) return { skipped: { key: item.key, reason: newer }, errors: [] }
    try {
      const { observation, errors } = target.kind === "registry"
        ? { observation: target.ecosystem === "go"
          ? await goLatest(client, target.name, { current: item.entry.latest_known_version, date: input.date })
          : await registryLatest[target.ecosystem](client, target.name), errors: [] }
        : target.kind === "go" ? await (goReleases ??= citedLatest(client, target, null))
        : await citedLatest(client, target, item.entry.latest_known_version ?? null, deps.githubToken)
      if ("error" in observation) return observation.error.status === 404
        ? { skipped: { key: item.key, reason: "HTTP 404" }, errors: [...errors, observation.error] }
        : { errors: [...errors, observation.error] }
      const { value, evidence } = observation
      const method = target.kind === "registry" ? METHODS[target.ecosystem]
        : target.kind === "github" && new URL(evidence.url).hostname === "api.github.com" ? "github-releases-api"
        : target.kind === "github" ? "github-releases-atom" : `${target.kind}-cited-release`
      const result = value.skipped ?? versionChange(item, value.version, input.date, method, evidence,
        target.kind === "github" ? githubVersionNumber : undefined)
      if (typeof result !== "string" && observation.relatedEvidence) result.evidence.push(...observation.relatedEvidence)
      return typeof result === "string"
        ? { success: true, skipped: { key: item.key, reason: result }, errors }
        : { success: true, change: result, errors }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      return { errors: [{ host: "local", url: item.path, status: null, message: `${item.key}: ${message}` }] }
    }
  }))
  return {
    changes: results.flatMap(({ change }) => change ? [change] : []).sort((a, b) => compareText(a.path, b.path)),
    skipped: results.flatMap(({ skipped }) => skipped ? [skipped] : []),
    // Entries sharing one failed response also share its error object.
    errors: [...new Set(results.flatMap(({ errors }) => errors))],
    cursor: batch.length < entries.length ? batch.at(-1)?.item.key ?? null : null,
    sources_succeeded: results.filter(({ success }) => success).length,
  }
}
