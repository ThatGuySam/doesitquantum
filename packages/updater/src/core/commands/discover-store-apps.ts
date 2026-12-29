import { entryFile } from "../../../../../scripts/entry-text"
import { normalizeProductName } from "../../../../../scripts/identity"
import { distributionCoordinate, type Distribution } from "../../../../../scripts/platforms"
import { catalogKey } from "../../../../../scripts/product"
import { calendarDate, entryProblems, type Entry } from "../../../../../scripts/schema"
import { HttpClient } from "../http"
import { readPlay } from "../sources/play"
import { readWinget } from "../sources/winget"
import type { StoreList } from "../sources/store-list"
import { compareText, type Evidence, type RunDeps, type RunInput, type RunResult } from "../types"
import { appExclusion, desktopSlug } from "./discover-apps"
import reviewedGroups from "../desktop-distributions.json"

export const ADDITIONAL_APP_STORES = ["play", "winget"] as const
type Store = typeof ADDITIONAL_APP_STORES[number]

interface DesktopGroup {
  name: string
  owner?: string
  basis: string
  distributions: Distribution[]
  evidence: Evidence[]
}

const groups: DesktopGroup[] = reviewedGroups as DesktopGroup[]

export function proposeStoreApps({ catalog, date }: RunInput, store: Store, list: StoreList): RunResult {
  const changes: RunResult["changes"] = []
  const skipped: RunResult["skipped"] = []
  const result = { changes, skipped, errors: list.errors, cursor: null, sources_succeeded: list.sources.length }
  const feed = list.sources[0]
  if (!feed || !list.rows.length) return result
  const windows = store === "winget"
  const ecosystem = windows ? "desktop-apps" : "android-apps"
  const method = windows ? "microsoft-store-chart" : "google-play-chart"
  const byKey = new Map(catalog.map((item) => [item.key, item]))
  const occupiedKeys = new Set(catalog.flatMap(({ key, entry }) => [key, ...(entry.aliases ?? [])]))
  const byDistribution = new Map(catalog.flatMap((item) => [
    ...(item.entry.distributions ?? []).map((distribution) => [distributionCoordinate(distribution).toLowerCase(), item] as const),
    ...(item.entry.registry ? [[item.entry.registry.toLowerCase(), item] as const] : []),
  ]))
  const names = new Set(catalog.filter(({ entry }) => windows ? entry.ecosystem !== "ios-apps" && entry.ecosystem !== "android-apps"
    : entry.ecosystem !== "ios-apps" && entry.ecosystem !== "desktop-apps").map(({ entry }) => normalizeProductName(entry.name)))
  const items = list.rows.map((row) => {
    const distribution: Distribution = windows ? { platform: "windows", store: "microsoft-store", id: row.id, url: row.url }
      : { platform: "android", store: "play", id: row.id, url: row.url }
    const registry = distributionCoordinate(distribution)
    const group = windows ? groups.find((candidate) =>
      candidate.distributions.some((item) => distributionCoordinate(item) === registry)) : undefined
    const known = byDistribution.get(registry.toLowerCase())
    const groupOwner = group && (group.owner ? byKey.get(group.owner) : undefined)
    const existing = known ?? groupOwner ?? group?.distributions.map((item) =>
      byDistribution.get(distributionCoordinate(item).toLowerCase())).find(Boolean)
    const additions = [...new Map([distribution, ...(group?.distributions ?? [])]
      .map((item) => [distributionCoordinate(item).toLowerCase(), item])).values()]
    const evidence = [...row.evidence, ...(group?.evidence ?? [])]
    const snapshot = { rank: row.rank, id: row.id, name: row.name, catalog_key: null as string | null,
      ...(row.sourcePosition ? { source_page_position: row.sourcePosition } : {}) }
    // A reviewed group can suggest a new distribution, but only an active listing
    // with this exact store coordinate can override its previous removal.
    const exclusion = !known && appExclusion(registry, date, feed.retrieved_at)
    if (exclusion) {
      skipped.push({ key: registry, reason: exclusion })
      return snapshot
    }
    if (existing) {
      snapshot.catalog_key = existing.key
      const distributions = existing.entry.distributions ?? []
      const missing = additions.filter((item) => !byDistribution.has(distributionCoordinate(item).toLowerCase()))
      if (missing.length) changes.push({
        op: "set", key: existing.key, path: existing.path, method: "agent:reviewed desktop build identity", evidence,
        expect: { distributions: existing.entry.distributions ?? null },
        fields: { distributions: [...distributions, ...missing], registry: existing.entry.registry ?? registry },
        changelog: { type: "corrected", summary: "Record reviewed distributions of the same desktop build." },
      })
      else skipped.push({ key: existing.key, reason: "already cataloged" })
      return snapshot
    }
    const name = (group?.name ?? row.name).replace(/\s+/g, " ").trim()
    const base = windows ? desktopSlug(name) || row.id.toLowerCase() : row.id.toLowerCase()
    const vendorSlug = row.vendor && desktopSlug(row.vendor)
    const qualified = windows && vendorSlug ? `${vendorSlug}-${base}` : base
    const unused = [base, qualified, `${qualified}-${row.id.toLowerCase()}`].find((id) => !occupiedKeys.has(`${ecosystem}/${id}`))
    const id = unused ?? base
    const key = `${ecosystem}/${id}`
    const display = names.has(normalizeProductName(name)) ? `${name} (${windows ? "Windows" : "Android"})` : name
    const uniqueName = names.has(normalizeProductName(display)) ? `${display} (${row.id})` : display
    const lookup = row.versionLookup ?? (row.version ? row.evidence.at(-1) : undefined)
    const scope = !windows ? `The Android chart identifies Google Play package ${row.id} without a verified version.`
      : row.version ? `The Microsoft Store reports version ${row.version} for Windows.`
      : lookup ? `The Microsoft Store returned no usable Windows package version for ${row.id}.`
      : `The Windows chart identifies Microsoft Store listing ${row.id} without a verified version.`
    const summary = `${scope} Key exchange and signature support remain unverified.`
    const capability = { status: "unknown", since_version: null, algorithm: null, note: "", sources: [] } as const
    const entry: Entry = {
      schema_version: 3, id, ecosystem, name: uniqueName, kind: "app", vendor: row.vendor, parent: null,
      registry, distributions: additions, upstream_url: row.url, aliases: [],
      description: null, description_source: null, latest_known_version: row.version,
      latest_known_version_source: lookup?.url ?? null, latest_known_version_checked: lookup ? date : null,
      uses_public_key_crypto: "indirect", key_exchange: { ...capability, sources: [] },
      signatures: { ...capability, sources: [] }, confidence: "unverified", summary,
      status_changed: date, last_verified: date,
      applicability: { value: "applicable", reason_code: "unreviewed",
        reason: "The app's network and cryptographic operations have not been reviewed yet." },
    }
    const problems = entryProblems(entry)
    if (!unused || !catalogKey(key) || problems.length) {
      skipped.push({ key: registry, reason: problems.join("; ") || "Cannot represent a unique catalog key" })
      return snapshot
    }
    changes.push({ op: "add-entry", key, path: entryFile(entry), entry, method, evidence, body: group ? `${summary}\n\n${group.basis}` : undefined,
      changelog: { type: "added", summary: windows ? "Add from the US Microsoft Store top free PC apps chart."
        : "Add from AppGoat's US Google Play top free chart." } })
    snapshot.catalog_key = key
    occupiedKeys.add(key)
    names.add(normalizeProductName(uniqueName))
    return snapshot
  })
  changes.push({ op: "write-file", key: `${ecosystem}/rankings`,
    path: `lists/${windows ? "winget/top-downloads" : "play/top-free-us"}/${date}.json`, method,
    evidence: list.sources, content: `${JSON.stringify({ feed_url: feed.url, retrieved_at: feed.retrieved_at, sha256: feed.sha256, items }, null, 2)}\n` })
  changes.sort((a, b) => compareText(a.path, b.path))
  return result
}

export async function discoverStoreApps(input: RunInput<{ store: Store; count?: number; country?: string }>, deps: RunDeps): Promise<RunResult> {
  const { store, count = 100, country = "us" } = input.options ?? {}
  if (!calendarDate(input.date) || !store || country.toLowerCase() !== "us" ||
    !Number.isSafeInteger(count) || count < 1 || count > 100) {
    throw new Error("Expected play or winget, a valid run date, count 1–100, and country us")
  }
  // Share a deadline across the serial chart pages, metadata batches and retries.
  // Leave time for catalog I/O and reporting within a two-minute run.
  const client = new HttpClient(deps, store === "winget" ? 100_000 : undefined)
  const list = await (store === "play" ? readPlay : readWinget)(client, count)
  return proposeStoreApps(input, store, list)
}
