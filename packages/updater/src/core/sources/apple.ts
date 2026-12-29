import { httpsUrl, nonEmpty } from "../../../../../scripts/schema"
import type { HttpClient, SourceResult } from "../http"
import type { SourceError } from "../types"
import { record } from "./release"

export const APP_STORES = ["ios", "mas", "mac"] as const
export type AppStore = typeof APP_STORES[number]

export interface ChartApp {
  trackId: string
  rank: number
  name: string
  bundleId?: string
  url?: string
}

export interface AppleApp {
  trackId: string
  bundleId: string
  seller: string | null
  version: string | null
  genre: string | null
  url?: string
  kind: string | null
  minimumOsVersion: string | null
  sellerUrl: string | null
}

function list(value: unknown, label: string): unknown[] {
  if (!Array.isArray(value)) throw new Error(`Expected ${label}`)
  return value
}

function label(value: unknown) {
  return value && typeof value === "object" && "label" in value ? value.label : undefined
}

function appUrl(value: unknown, trackId: string): string | undefined {
  if (!httpsUrl(value)) return undefined
  const url = new URL(value)
  if (!["apps.apple.com", "itunes.apple.com"].includes(url.hostname) || url.username || url.password || url.port) return undefined
  if (!url.pathname.replace(/\/$/, "").endsWith(`/id${trackId}`)) return undefined
  return url.origin + url.pathname
}

const APP_STORE_ID = /^[1-9]\d{0,15}$/

function chartRows(body: string, modern: boolean): ChartApp[] {
  const feed = record(record(JSON.parse(body)).feed)
  const rows = list(modern ? feed.results : feed.entry, "a chart")
  if (rows.length === 0) throw new Error("Apple chart is empty")
  const seen = new Set<string>()
  return rows.flatMap((raw, index) => {
    const row = record(raw)
    const legacyId = modern ? {} : record(record(row.id).attributes)
    const id = modern ? row.id : legacyId["im:id"]
    const name = modern ? row.name : label(row["im:name"])
    if (typeof id !== "string" || !APP_STORE_ID.test(id) || !nonEmpty(name)) throw new Error("Invalid Apple chart row")
    if (seen.has(id)) return []
    seen.add(id)
    const bundleId = legacyId["im:bundleId"]
    return [{ trackId: id, rank: index + 1, name: name.trim(),
      ...(nonEmpty(bundleId) ? { bundleId } : {}), url: appUrl(modern ? row.url : label(row.id), id) }]
  })
}

export async function readAppChart(client: HttpClient, store: AppStore, country: string, count: number) {
  if (!/^[a-z]{2}$/.test(country)) throw new Error("Expected a two-letter country code")
  const legacy = `https://itunes.apple.com/${country}/rss`
  const modern = `https://rss.marketingtools.apple.com/api/v2/${country}`
  const feeds = store === "ios" ? [
    { url: `${modern}/apps/top-free/100/apps.json`, modern: true },
    { url: `${legacy}/topfreeapplications/limit=100/json`, modern: false },
  ] : [
    { url: `${legacy}/topfreemacapps/limit=100/json`, modern: false },
    { url: `${legacy}/topfreemacapps/limit=200/json`, modern: false },
    { url: `${modern}/mac-apps/top-free/100/apps.json`, modern: true },
  ]
  const errors: SourceError[] = []
  for (const feed of feeds) {
    const result = await client.get(feed.url, (body) => chartRows(body, feed.modern).slice(0, count))
    if ("value" in result) return { chart: result, errors }
    errors.push(result.error)
  }
  return { chart: null, errors }
}

export function lookupApps(client: HttpClient, ids: string[], country: string, store?: AppStore): Promise<SourceResult<AppleApp[]>> {
  if (!ids.length || ids.length > 100 || !ids.every((id) => APP_STORE_ID.test(id)) || !/^[a-z]{2}$/.test(country)) {
    throw new Error("Apple Lookup needs 1–100 valid IDs and a two-letter country code")
  }
  const requested = new Set(ids)
  const url = `https://itunes.apple.com/lookup?id=${ids.join(",")}&country=${country}`
  return client.get(url, (body) => list(record(JSON.parse(body)).results, "Apple Lookup results").flatMap((raw) => {
    const row = record(raw)
    if (typeof row.trackId !== "string" && !Number.isSafeInteger(row.trackId)) return []
    const trackId = String(row.trackId)
    const url = appUrl(row.trackViewUrl, trackId)
    // A returned listing URL must identify the requested app. Omitted metadata gets
    // the same bounded, individual retry as an absent result.
    if (row.trackViewUrl != null && !url) return []
    if (!requested.has(trackId) || !nonEmpty(row.bundleId) || !["software", "mac-software"].includes(String(row.kind)) ||
      (store === "ios" && row.kind !== "software")) return []
    return [{
      trackId, bundleId: row.bundleId, seller: nonEmpty(row.sellerName) ? row.sellerName.trim() : null,
      version: nonEmpty(row.version) ? row.version.trim() : null, genre: nonEmpty(row.primaryGenreName) ? row.primaryGenreName.trim() : null,
      url, kind: nonEmpty(row.kind) ? row.kind : null,
      minimumOsVersion: nonEmpty(row.minimumOsVersion) ? row.minimumOsVersion : null,
      sellerUrl: httpsUrl(row.sellerUrl) ? row.sellerUrl : null,
    }]
  }))
}
