import { entryFile } from "../../../../../scripts/entry-text"
import { normalizeProductName } from "../../../../../scripts/identity"
import { distributionCoordinate, type Distribution } from "../../../../../scripts/platforms"
import { catalogKey, plainSentence } from "../../../../../scripts/product"
import { calendarDate, entryProblems, type Capability, type Entry } from "../../../../../scripts/schema"
import { HttpClient } from "../http"
import { normalizeKey } from "../map"
import { APP_STORES, lookupApps, readAppChart, type AppleApp, type AppStore, type ChartApp } from "../sources/apple"
import { compareText, type Evidence, type RunDeps, type RunInput, type RunResult } from "../types"

const APPLE_TLS_GUIDE: Evidence = {
  url: "https://support.apple.com/en-us/122756",
  retrieved_at: "2026-12-10T02:12:58.316Z",
  sha256: "3b977ffed5d30931f79ebf07737c21b350879cd7afd268533f1ad1af50cae0f9",
}

const LOOKUP_RETRIES = 8

export function desktopSlug(name: string): string {
  return name.normalize("NFKD").toLowerCase().replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 100)
}

function appEntry(app: ChartApp, lookup: AppleApp, id: string, ecosystem: string, distribution: Distribution, date: string, source: Evidence): Entry {
  const summary = "Not reviewed yet."
  const capability: Capability = { status: "unknown", since_version: null, algorithm: null, note: "", sources: [] }
  const sentence = lookup.genre && lookup.seller ? `${app.name} is a ${lookup.genre.toLowerCase()} app from ${lookup.seller}.` : null
  const description = plainSentence(sentence) &&
    !/\b(?:post[- ]quantum|quantum[- ]safe|not applicable|needs (?:setup|info))\b/i.test(sentence) ? sentence : null
  const version = distribution.platform === "macos" && lookup.kind !== "mac-software" ? null : lookup.version
  return {
    schema_version: 3, id, ecosystem, name: app.name, kind: "app", vendor: lookup.seller, parent: null,
    uses_public_key_crypto: "indirect", key_exchange: capability, signatures: capability, summary,
    last_verified: date, status_changed: date, confidence: "unverified", aliases: [],
    applicability: { value: "applicable", reason_code: "unreviewed",
      reason: "The app's network and cryptographic operations have not been reviewed yet." },
    registry: distributionCoordinate(distribution), upstream_url: distribution.url,
    distributions: [distribution],
    description, description_source: description ? source.url : null,
    latest_known_version: version, latest_known_version_source: source.url, latest_known_version_checked: date,
    dependencies: [{ target: "tool/network-framework", constraint: "system", usage: "possible",
      basis: "inferred", source: APPLE_TLS_GUIDE.url }],
  }
}

export async function discoverApps(input: RunInput<{ store: AppStore; country?: string; count?: number }>, deps: RunDeps): Promise<RunResult> {
  const { date, options } = input
  if (!calendarDate(date)) throw new Error("Expected a run date in YYYY-MM-DD format")
  const store = options?.store
  if (!store || !APP_STORES.some((value) => store === value)) throw new Error("Expected the ios or mas App Store")
  const iosChart = store === "ios"
  const country = (options?.country ?? "us").trim().toLowerCase()
  const count = options?.count ?? 100
  if (!Number.isSafeInteger(count) || count < 1 || count > 100) throw new Error("App count must be between 1 and 100")
  const client = new HttpClient(deps)
  const { chart, errors } = await readAppChart(client, store, country, count)
  const changes: RunResult["changes"] = []
  const skipped: RunResult["skipped"] = []
  if (!chart) return { changes, skipped, errors, cursor: null, sources_succeeded: 0 }

  const sources = [chart.evidence]
  const details = new Map<string, { app: AppleApp; evidence: Evidence }>()
  async function collect(ids: string[]) {
    const result = await lookupApps(client, ids, country, store)
    if ("error" in result) {
      errors.push(result.error)
      return false
    }
    sources.push(result.evidence)
    for (const [id, matches] of Map.groupBy(result.value, ({ trackId }) => trackId)) {
      const preferred = matches.filter(({ kind }) => kind === (iosChart ? "software" : "mac-software"))
      const picked = preferred.length === 1 ? preferred[0] : preferred.length === 0 && matches.length === 1 ? matches[0] : undefined
      if (picked) details.set(id, { app: picked, evidence: result.evidence })
    }
    return true
  }
  const ids = chart.value.map(({ trackId }) => trackId)
  if (await collect(ids)) {
    const omitted = ids.filter((id) => !details.has(id)).slice(0, LOOKUP_RETRIES)
    for (const id of omitted) await collect([id])
  }

  const chartEcosystem = iosChart ? "ios-apps" : "desktop-apps"
  const chartStore = iosChart ? "app-store" : "mac-app-store"
  const occupied = new Set(input.catalog.map(({ key }) => key))
  const byTrack = new Map(input.catalog.flatMap(({ entry, key }) =>
    [entry.registry, ...(entry.distributions ?? []).map(distributionCoordinate)].flatMap((coordinate) => coordinate ? [[coordinate, key] as const] : [])))
  const byAlias = new Map(input.catalog.flatMap(({ entry, key }) => (entry.aliases ?? []).map((alias) => [normalizeKey(alias), key] as const)))
  const catalogKeys = new Set(occupied)
  const byName = new Map(input.catalog.filter(({ entry }) => !entry.registry)
    .map(({ entry, key }) => [`${entry.ecosystem}/${normalizeProductName(entry.name)}`, key]))
  const byBundle = new Map<string, string>()
  const method = "apple-app-store-chart"
  const items = chart.value.map((app) => {
    const registry = `${chartStore}/${app.trackId}`
    const observation = details.get(app.trackId)
    const bundle = app.bundleId ?? observation?.app.bundleId ?? null
    const row = { rank: app.rank, track_id: app.trackId, bundle_id: bundle, name: app.name, catalog_key: null as string | null }
    const iosBundle = bundle ? `ios-apps/${bundle.toLowerCase()}` : null
    // Universal purchase can return iOS metadata for a separate Mac build.
    const sharedAppleId = byTrack.has(`app-store/${app.trackId}`) || (iosBundle !== null && catalogKeys.has(iosBundle))
    const ecosystem = iosChart || (observation?.app.kind === "software" && !sharedAppleId) ? "ios-apps" : "desktop-apps"
    const bundleKey = ecosystem === "ios-apps" ? iosBundle : null
    const registered = byTrack.get(registry) ?? byTrack.get(`${chartEcosystem}/${app.trackId}`) ??
      byAlias.get(registry) ?? byAlias.get(`${chartEcosystem}/${app.trackId}`) ??
      (bundleKey ? byAlias.get(bundleKey) ?? (catalogKeys.has(bundleKey) ? bundleKey : null) : null) ??
      byName.get(`${ecosystem}/${normalizeProductName(app.name)}`)
    if (registered) {
      row.catalog_key = registered
      skipped.push({ key: registered, reason: "already cataloged" })
      return row
    }
    if (!observation || !bundle || (app.bundleId && app.bundleId.toLowerCase() !== observation.app.bundleId.toLowerCase())) {
      skipped.push({ key: registry, reason: observation ? "Lookup disagrees with the chart bundle ID" : "Lookup did not return app metadata" })
      return row
    }
    const known = byBundle.get(`${ecosystem}/${bundle}`)
    if (known) {
      row.catalog_key = known
      skipped.push({ key: registry, reason: "bundle already proposed" })
      return row
    }
    let base = ecosystem === "desktop-apps" ? desktopSlug(app.name) || bundle.toLowerCase() : bundle.toLowerCase()
    if (ecosystem === "desktop-apps" && occupied.has(`${ecosystem}/${base}`) && observation.app.seller) {
      base = `${desktopSlug(observation.app.seller)}-${base}`
    }
    const id = occupied.has(`${ecosystem}/${base}`) ? `${base}-${app.trackId}` : base
    const key = `${ecosystem}/${id}`
    if (!catalogKey(key) || occupied.has(key)) {
      skipped.push({ key: registry, reason: "bundle ID cannot be represented as a unique catalog key" })
      return row
    }
    const url = observation.app.url ?? app.url ?? `https://apps.apple.com/app/id${app.trackId}`
    const distribution: Distribution = { platform: iosChart ? "ios" : "macos", store: chartStore, id: app.trackId,
      url: iosChart ? url : `${url}?platform=mac` }
    const entry = appEntry(app, observation.app, id, ecosystem, distribution, date, observation.evidence)
    const problems = entryProblems(entry)
    if (problems.length) {
      skipped.push({ key, reason: problems.join("; ") })
      return row
    }
    const body = !iosChart && observation.app.kind === "software"
      ? "Mac App Store chart entry. Apple Lookup returned iOS metadata for the chart ID. The Mac build version requires its own evidence."
      : undefined
    changes.push({ op: "add-entry", key, path: entryFile(entry), entry, method, body,
      changelog: { type: "added", summary: `Add from the ${country.toUpperCase()} App Store top free ${iosChart ? "iPhone" : "Mac"} apps.` },
      evidence: [chart.evidence, observation.evidence, APPLE_TLS_GUIDE] })
    occupied.add(key)
    byBundle.set(`${ecosystem}/${bundle}`, key)
    row.catalog_key = key
    return row
  })
  const snapshot = { feed_url: chart.evidence.url, retrieved_at: chart.evidence.retrieved_at,
    sha256: chart.evidence.sha256, items }
  changes.push({ op: "write-file", key: `${chartEcosystem}/rankings`, path: `lists/app-store/${iosChart ? "ios" : "mas"}-top-free-${country}/${date}.json`,
    method, content: `${JSON.stringify(snapshot, null, 2)}\n`, evidence: sources })
  return { changes: changes.sort((a, b) => compareText(a.path, b.path)), skipped, errors, cursor: null, sources_succeeded: sources.length }
}
