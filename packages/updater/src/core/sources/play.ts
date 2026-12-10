import { decodeHTML } from "entities/decode"
import { isRecord, nonEmpty } from "../../../../../scripts/schema"
import type { HttpClient } from "../http"
import type { StoreList } from "./store-list"

export const PLAY_CHART = "https://appgoat.ai/tools/top-charts/google-play/us/all"
const card = /<li><span class="ct-rank">(\d+)<\/span>(?:(?!<\/li>)[\s\S])*?<a href="([^"]+)"[^>]+class="ct-title">([^<]+)<\/a><div class="ct-sub">([^<]*)<\/div>/g

export function playChart(body: string, count: number) {
  if (!body.includes("Top free Android apps on Google Play in the US") ||
    !/<div class="meta">Updated [^<]+<\/div>/.test(body)) throw new Error("Expected a dated US free Google Play chart")
  const rows = [...body.matchAll(card)].slice(0, count).map((match) => {
    const rank = Number(match[1])
    const listing = new URL(decodeHTML(match[2]!))
    const id = listing.searchParams.get("id") ?? ""
    if (listing.origin !== "https://play.google.com" || listing.pathname !== "/store/apps/details" ||
      listing.searchParams.get("gl")?.toLowerCase() !== "us" || !/^[a-z][\w]*(?:\.[\w]+)+$/i.test(id)) {
      throw new Error("Invalid US Google Play listing in chart")
    }
    return { rank, id, name: decodeHTML(match[3]!), vendor: decodeHTML(match[4]!).split(" · ★")[0]!.trim() || null,
      version: null, url: `https://play.google.com/store/apps/details?id=${encodeURIComponent(id)}&hl=en_US&gl=US` }
  })
  if (rows.length !== count || rows.some(({ rank }, i) => rank !== i + 1) || new Set(rows.map(({ id }) => id)).size !== count) {
    throw new Error("Missing or duplicate Google Play chart positions")
  }
  return rows
}

function listingMetadata(body: string) {
  for (const match of body.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    const value: unknown = JSON.parse(match[1]!)
    if (isRecord(value) && nonEmpty(value.name) && isRecord(value.author) && nonEmpty(value.author.name)) {
      return { name: value.name, vendor: value.author.name }
    }
  }
  throw new Error("Missing publisher and title in Google Play listing")
}

export async function readPlay(client: HttpClient, count: number): Promise<StoreList> {
  const result = await client.get(PLAY_CHART, (body) => playChart(body, count), "text/html")
  if ("error" in result) return { rows: [], sources: [], errors: [result.error] }
  const response: StoreList = { rows: [], sources: [result.evidence], errors: [] }
  for (const row of result.value) {
    const evidence = [result.evidence]
    if (!row.vendor) {
      const detail = await client.get(row.url, listingMetadata, "text/html")
      if ("error" in detail) response.errors.push(detail.error)
      else {
        Object.assign(row, detail.value)
        evidence.push(detail.evidence)
        response.sources.push(detail.evidence)
      }
    }
    response.rows.push({ ...row, evidence })
  }
  return response
}
