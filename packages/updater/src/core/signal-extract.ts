import { decodeHTML } from "entities/decode"
import { httpsUrl, isRecord } from "../../../../scripts/schema"
import { normalizeQuoteText } from "./quote"
import type { Signal } from "./signal-registry"

const KEYWORDS = ["ML-KEM", "MLKEM", "ML-DSA", "MLDSA", "X25519MLKEM768", "post-quantum", "PQC",
  "FIPS 203", "FIPS 204", "FIPS 205", "SLH-DSA", "FN-DSA", "HQC", "hybrid key exchange"]

export interface SignalArticle {
  title: string
  text: string
  date: number
  url: string
}

function field(xml: string, names: string): string {
  const value = xml.match(new RegExp(`<(?:${names})(?:\\s[^>]*)?>([\\s\\S]*?)<\\/(?:${names})>`, "i"))?.[1] ?? ""
  return decodeHTML(value.trim().replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/, "$1"))
}

function article(title: unknown, text: unknown, date: unknown, url: unknown): SignalArticle[] {
  return typeof title === "string" && typeof text === "string" && typeof date === "string" &&
    Number.isFinite(Date.parse(date)) && httpsUrl(url)
    ? [{ title: decodeHTML(title).replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim(),
      text: normalizeQuoteText(`${title} ${text}`), date: Date.parse(date), url }]
    : []
}

export function signalArticles(text: string, kind: Signal["kind"]): SignalArticle[] {
  if (kind === "github-releases" && /^[\s]*[\[{]/.test(text)) {
    const value: unknown = JSON.parse(text)
    return (Array.isArray(value) ? value : [value]).flatMap((release) =>
      isRecord(release) && !release.draft && !release.prerelease ?
        article(release.name || release.tag_name, release.body ?? "", release.published_at, release.html_url) : [])
  }
  if (!/<(?:rss|feed|rdf:RDF)(?:\s|>)/i.test(text)) throw new Error("Expected an RSS or Atom feed")
  return [...text.matchAll(/<(item|entry)\b[^>]*>([\s\S]*?)<\/\1>/gi)].flatMap(([, , body]) => {
    const link = [...body!.matchAll(/<link\b[^>]*>/gi)].find(([tag]) => !/\brel=["'](?!alternate["'])/.test(tag))
    const href = link?.[0].match(/\bhref=(["'])(.*?)\1/i)?.[2]
    return article(field(body!, "title"), field(body!, "content:encoded|content|description|summary"),
      field(body!, "published|pubDate|dc:date") || field(body!, "updated"),
      href ? decodeHTML(href) : field(body!, "link"))
  })
}

export function keywordHit(text: string, keywords = KEYWORDS): boolean {
  return keywords.some((word) => {
    const pattern = normalizeQuoteText(word).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    return new RegExp(`(?:^|[^a-z0-9])${pattern}(?=$|[^a-z]|[0-9])`).test(text)
  })
}

export function tableValue(html: string, name: string, column: number): string | undefined {
  const wanted = normalizeQuoteText(name)
  const matches: string[][] = []
  // AWS also serializes a copy of the table in a page script.
  const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, "")
  for (const [, body] of markup.matchAll(/<table\b[^>]*>([\s\S]*?)<\/table>/gi)) {
    for (const [, row] of body!.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
      const cells = [...row!.matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi)]
        .map(([, cell]) => normalizeQuoteText(cell!))
      if (cells[0] === wanted) matches.push(cells)
    }
  }
  if (matches.length !== 1) return undefined
  const cell = matches[0]?.[column]
  if (/^opt[ -]in\b/.test(cell ?? "")) return "Opt in"
  if (/^transparent\b/.test(cell ?? "")) return "Transparent"
  return cell || undefined
}

function jsonPath(value: unknown, path: string): unknown {
  return path.split(".").filter(Boolean).reduce((part: unknown, key) => {
    if (Array.isArray(part) && /^\d+$/.test(key)) return part[Number(key)]
    return isRecord(part) && Object.hasOwn(part, key) ? part[key] : undefined
  }, value)
}

export function scalarSignal(body: string, status: number, { extract, url }: Signal): string {
  if (extract.type === "status") {
    if (status !== 200 && status !== 404) throw new Error("Expected HTTP 200 or 404")
    return String(status)
  }
  if (extract.type === "regex") {
    const matches = [...body.matchAll(new RegExp(extract.expr, "gim"))]
    if (matches.length !== 1 || !matches[0]?.[1]) throw new Error("Expected one regex capture")
    return normalizeQuoteText(matches[0][1])
  }
  const [path, filter, argument] = extract.expr.split("|")
  // ChromeStatus prefixes its feature JSON with an anti-XSSI line.
  const json = url.startsWith("https://chromestatus.com/api/") ? body.replace(/^\)\]\}'\r?\n/, "") : body
  const selected = jsonPath(JSON.parse(json), path!)
  if (filter === "flag") {
    const matches = Array.isArray(selected) ? selected.filter((item) => isRecord(item) && item.key === argument) : []
    const value = matches.length === 1 ? matches[0].value : undefined
    if (typeof value !== "boolean") throw new Error("Expected one boolean protocol feature flag")
    return String(value)
  }
  if (filter === "bit") {
    if (typeof selected !== "string" || !/^0x(?:[\da-f]{2})*$/i.test(selected) || !/^\d+$/.test(argument ?? "")) {
      throw new Error("Expected a hexadecimal feature bitmap")
    }
    const bit = Number(argument)
    const byte = Number.parseInt(selected.slice(2 + Math.floor(bit / 8) * 2, 4 + Math.floor(bit / 8) * 2) || "00", 16)
    return String(Boolean(byte & (1 << (bit % 8))))
  }
  if (selected === undefined || selected === null || filter) throw new Error("Signal JSON value is missing")
  return typeof selected === "string" ? selected : JSON.stringify(selected)
}
