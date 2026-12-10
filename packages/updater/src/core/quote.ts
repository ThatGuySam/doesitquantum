import { decodeHTML } from "entities/decode"
import type { HttpClient } from "./http"
import type { Evidence, SourceError } from "./types"

const inlineTags = /<\/?(?:a|abbr|b|button|code|em|i|kbd|mark|span|strong|sub|sup|u)\b[^>]*>/gi
const acceptMarkdown = "text/markdown"
const acceptHtml = "text/html"

export function normalizeQuoteText(text: string): string {
  return decodeHTML(text
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(inlineTags, "")
    .replace(/<\/?[a-z][^>]*>/gi, " "))
    .normalize("NFKC")
    .replace(/[\u2018\u2019\u201a\u201b]/g, "'")
    .replace(/[\u201c\u201d\u201e\u201f]/g, '"')
    .replace(/[\u2010-\u2015\u2212]/g, "-")
    .replace(/!?\[([^\]\n]+)\]\((?:[^()\n]|\([^()\n]*\))*\)/g, "$1")
    .replace(/^[ \t]*(?:>+[ \t]*|#{1,6}[ \t]+)+/gm, "")
    .replace(/(?<![\p{L}\p{N}])(__?)([^\n]+?)\1(?![\p{L}\p{N}])/gu, "$2")
    .replace(/[*`]/g, "")
    .replace(/\|/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:!?)\]}])/g, "$1")
    .replace(/([([{])\s+/g, "$1")
    .trim()
    .toLowerCase()
}

type Variant = { url: string; accept: string; explicit?: boolean }
type QuoteMatch =
  | { kind: "found" | "quote-missing"; evidence: Evidence[] }
  | { kind: "source-unreachable" | "could-not-check"; evidence: Evidence[]; errors: SourceError[] }

function variants(input: string): Variant[] {
  const url = new URL(input)
  url.hash = ""
  const targets: Variant[] = []
  if (url.hostname === "developers.cloudflare.com" && !url.pathname.endsWith(".md")) {
    const markdown = new URL(url)
    markdown.pathname = url.pathname.replace(/\/?$/, "/index.md")
    targets.push({ url: markdown.href, accept: acceptMarkdown, explicit: true })
  }
  if (url.hostname === "github.com" && /^\/[^/]+\/[^/]+\/blob\/.+\.mdx?$/i.test(url.pathname)) {
    const markdown = new URL(url)
    markdown.hostname = "raw.githubusercontent.com"
    markdown.pathname = url.pathname.replace(/^((?:\/[^/]+){2})\/blob\//, "$1/")
    targets.push({ url: markdown.href, accept: acceptMarkdown, explicit: true })
  }
  targets.push({ url: url.href, accept: acceptMarkdown }, { url: url.href, accept: acceptHtml })
  return targets
}

function checkable(body: string, type: string): boolean {
  return !type.includes("application/pdf") && !/^%PDF-/.test(body)
    && !/<title>\s*(?:just a moment|access denied|attention required|request blocked)\b/i.test(body)
    && !/\bcf-browser-verification\b/.test(body)
}

export async function checkSourceQuote(client: HttpClient, input: string, quote: string): Promise<QuoteMatch> {
  const needle = normalizeQuoteText(quote)
  const evidence: Evidence[] = []
  const errors: SourceError[] = []
  if (!needle || /\.pdf$/i.test(new URL(input).pathname)) return { kind: "could-not-check", evidence, errors }
  let unchecked = false
  let missedHtml = false
  let missedMarkdown = false
  for (const variant of variants(input)) {
    const result = await client.get(variant.url, (body, metadata) => ({ body, ...metadata }), variant.accept)
    if ("error" in result) {
      if (result.error.status === 404 && variant.explicit) continue
      if (result.error.status === 406 && variant.accept === acceptMarkdown) continue
      errors.push(result.error)
      continue
    }
    const { body, contentType, status } = result.value
    const normalized = checkable(body, contentType) ? normalizeQuoteText(body) : ""
    if (status !== 200 || !normalized) {
      unchecked = true
      continue
    }
    const found = normalized.includes(needle)
    const isHtml = contentType.includes(acceptHtml) || /^\s*(?:<!doctype html|<[a-z][a-z0-9-]*[\s>])/i.test(body)
    if (variant.accept === acceptHtml || !isHtml || found) {
      evidence.push({ ...result.evidence, http_status: status })
    }
    if (found) return { kind: "found", evidence }
    if (isHtml) missedHtml = true
    else if (variant.accept === acceptMarkdown || contentType.includes(acceptMarkdown)) missedMarkdown = true
  }
  if (errors.some(({ status }) => status === null || status !== 200)) return { kind: "source-unreachable", evidence, errors }
  if (errors.length || unchecked || !evidence.length) return { kind: "could-not-check", evidence, errors }
  if (missedHtml && missedMarkdown) {
    const source = new URL(input)
    source.hash = ""
    const canonical = evidence.find(({ url }) => url === source.href)
    if (canonical) {
      canonical.url = input
      canonical.quote_missing = { quote, html: true, markdown: true }
    }
  }
  return { kind: "quote-missing", evidence }
}
