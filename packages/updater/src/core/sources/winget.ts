import { decodeHTML } from "entities/decode"
import { httpsUrl, isRecord, nonEmpty } from "../../../../../scripts/schema"
import type { HttpClient } from "../http"
import type { Evidence } from "../types"
import type { StoreList } from "./store-list"

export const WINDOWS_CHART = "https://www.microsoft.com/en-us/store/top-free/apps/pc"
const DISPLAY_CATALOG = "https://displaycatalog.mp.microsoft.com/v7.0/products"
const desktopArchitectures = new Set(["x64", "arm64", "x86", "neutral"])
const versionPattern = /^\d+(?:\.\d+){1,3}$/

export function windowsChart(body: string, offset: number) {
  const span = /Showing (\d+) - (\d+) of (\d+) items/.exec(body)
  const cards = [...body.matchAll(/data-bi-pid="([a-z0-9]+)"\s+data-bi-prdname="([^"]+)"/gi)]
    .map((match, i) => ({ id: match[1]!.toUpperCase(), name: decodeHTML(match[2]!), position: offset + i + 1 }))
  if (!span || !cards.length || Number(span[1]) !== offset + 1 || Number(span[2]) !== offset + cards.length ||
    Number(span[2]) > Number(span[3]) ||
    new Set(cards.map(({ id }) => id)).size !== cards.length) throw new Error("Invalid Microsoft Store chart pagination")
  return cards
}

const records = (value: unknown) => Array.isArray(value) ? value.filter(isRecord) : []
const compareVersion = (a: string, b: string) => {
  const left = a.split(".").map(Number)
  const right = b.split(".").map(Number)
  for (let i = 0; i < 4; i++) {
    const diff = (left[i] ?? 0) - (right[i] ?? 0)
    if (diff) return diff
  }
  return 0
}

export function windowsMetadata(body: string, requested: ReadonlySet<string>) {
  const document: unknown = JSON.parse(body)
  if (!isRecord(document) || !Array.isArray(document.Products)) throw new Error("Expected DisplayCatalog products")
  const seen = new Set<string>()
  return records(document.Products).map((product) => {
    const { ProductId, PreferredSkuId } = product
    if (typeof ProductId !== "string" || !requested.has(ProductId) || seen.has(ProductId)) throw new Error("Unexpected or repeated DisplayCatalog product")
    seen.add(ProductId)
    const locales = records(product.LocalizedProperties)
    const localized = locales.find(({ Language }) => String(Language).toLowerCase() === "en-us") ?? locales[0]
    const versions: string[] = []
    for (const display of records(product.DisplaySkuAvailabilities)) {
      const sku = display.Sku
      if (!nonEmpty(PreferredSkuId) || !isRecord(sku) || sku.SkuId !== PreferredSkuId || !isRecord(sku.Properties)) continue
      const { VersionString, Packages } = sku.Properties
      if (typeof VersionString === "string" && versionPattern.test(VersionString)) versions.push(VersionString)
      for (const item of records(Packages)) {
        if (!Array.isArray(item.Architectures) || !item.Architectures.some((arch) => desktopArchitectures.has(arch))) continue
        const version = /_(\d+(?:\.\d+){3})_/.exec(String(item.PackageFullName))?.[1]
        if (version) versions.push(version)
      }
    }
    return { id: ProductId, vendor: nonEmpty(localized?.PublisherName) ? localized.PublisherName : null,
      homepage: typeof localized?.PublisherWebsiteUri === "string" && httpsUrl(localized.PublisherWebsiteUri) ? localized.PublisherWebsiteUri : undefined,
      version: versions.sort(compareVersion).at(-1) ?? null }
  })
}

export async function readWinget(client: HttpClient, count: number): Promise<StoreList> {
  const list: StoreList = { rows: [], sources: [], errors: [] }
  const cards = new Map<string, ReturnType<typeof windowsChart>[number] & { evidence: Evidence[] }>()
  const pages = new Map<number, ReturnType<typeof windowsChart>>()
  for (const offset of [0, 49, 50, 100]) {
    if (cards.size >= count && (offset !== 50 || !pages.has(49))) break
    const url = offset ? `${WINDOWS_CHART}?skipitems=${offset}` : WINDOWS_CHART
    // If both 15-second attempts expire, allow the final chart attempt 30 seconds.
    // The shared run deadline also caps that final attempt.
    const page = await client.get(url, (body) => windowsChart(body, offset), "text/html",
      undefined, undefined, { extendFinalTimeout: true })
    if ("error" in page) {
      list.errors.push(page.error)
      return list
    }
    list.sources.push(page.evidence)
    pages.set(offset, page.value)
    for (const card of page.value) {
      if (!cards.has(card.id)) cards.set(card.id, { ...card, evidence: [page.evidence] })
    }
  }
  const error = (message: string) => ({ ...list, errors: [...list.errors, { host: "www.microsoft.com", url: WINDOWS_CHART, status: 200, message }] })
  const overlap = pages.get(49)
  const second = pages.get(50)
  if (overlap && (pages.get(0)?.at(-1)?.id !== overlap[0]?.id ||
    (second && overlap.slice(1).some((card, index) => card.id !== second[index]?.id)))) {
    return error("Microsoft Store chart changed across the page boundary")
  }
  if (cards.size < count) return error("Microsoft Store chart has too few distinct listings")
  const ranked = [...cards.values()].slice(0, count)
  // The 49-card first page can repeat its last listing at position 50.
  // Other gaps after deduplication would silently promote lower-ranked apps.
  const repeatedBoundary = pages.get(0)?.length === 49 && pages.has(49)
  if (ranked.some(({ position }, i) => position !== i + 1 + (repeatedBoundary && i >= 49 ? 1 : 0))) {
    return error("Microsoft Store chart has missing positions or repeated listings")
  }
  for (let i = 0; i < ranked.length; i += 10) {
    const batch = ranked.slice(i, i + 10)
    const ids = batch.map(({ id }) => id)
    const query = new URLSearchParams({ bigIds: ids.join(","), market: "US", languages: "en-us" })
    const result = await client.get(`${DISPLAY_CATALOG}?${query}`, (body) => windowsMetadata(body, new Set(ids)))
    if ("error" in result) list.errors.push(result.error)
    else {
      list.sources.push(result.evidence)
      if (result.value.length !== ids.length) {
        const missing = ids.filter((id) => !result.value.some((product) => product.id === id))
        list.errors.push({ host: new URL(DISPLAY_CATALOG).hostname, url: result.evidence.url, status: 200,
          message: `Missing DisplayCatalog products: ${missing.join(", ")}` })
      }
    }
    for (const [index, { id, name, position, evidence }] of batch.entries()) {
      const product = "value" in result ? result.value.find((value) => value.id === id) : undefined
      const versionLookup = product && "evidence" in result ? result.evidence : undefined
      list.rows.push({ id, name, rank: i + index + 1, sourcePosition: position, vendor: product?.vendor ?? null,
        version: product?.version ?? null, homepage: product?.homepage, url: `https://apps.microsoft.com/detail/${id}?hl=en-US&gl=US`,
        versionLookup, evidence: versionLookup ? [...evidence, versionLookup] : evidence })
    }
  }
  return list
}
