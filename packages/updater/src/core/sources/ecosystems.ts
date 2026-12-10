import { nonEmpty } from "../../../../../scripts/schema"
import type { HttpClient, SourceResult } from "../http"
import type { PackageEcosystem } from "../map"
import type { Evidence, SourceError } from "../types"
import { sourceMetadata, type Metadata } from "./metadata"
import { record } from "./release"

const PER_PAGE = 100
export const RANK_LIMIT = 300

export interface RankedPackage extends Metadata {
  name: string
  rank: number
  metric: string
  value: number
  evidence: Evidence
}

type RankedRow = Omit<RankedPackage, "rank" | "evidence">

function rankRow(name: unknown, value: unknown, metric: string, metadata: Metadata = {}): RankedRow {
  if (!nonEmpty(name) || typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    throw new Error("Invalid package ranking row")
  }
  return { name: name.trim(), value, metric, ...metadata }
}

function pageUrl(registry: PackageEcosystem, page: number): string {
  if (registry === "pypi") return "https://hugovk.dev/top-pypi-packages/top-pypi-packages-30-days.min.json"
  if (registry === "crates") return `https://crates.io/api/v1/crates?sort=downloads&per_page=${PER_PAGE}&page=${page}`
  const source = { npm: "npmjs.org", rubygems: "rubygems.org", go: "proxy.golang.org" }[registry]
  const sort = registry === "go" ? "dependent_packages_count" : "downloads"
  return `https://packages.ecosyste.ms/api/v1/registries/${source}/packages?sort=${sort}&order=desc&per_page=${PER_PAGE}&page=${page}`
}

function readPage(registry: PackageEcosystem, body: string): RankedRow[] {
  const payload: unknown = JSON.parse(body)
  const rows = registry === "crates" ? record(payload).crates : registry === "pypi" ? record(payload).rows : payload
  if (!Array.isArray(rows)) throw new Error("Expected package ranking rows")
  return rows.slice(0, registry === "pypi" ? RANK_LIMIT : PER_PAGE).map((raw: unknown) => {
    const row = record(raw)
    const metadata = sourceMetadata(row.description, row.keywords, row.repository_url ?? row.repository)
    if (registry === "pypi") return rankRow(row.project, row.download_count, "downloads_last_30_days")
    if (registry === "go") return rankRow(row.name, row.dependent_packages_count, "dependent_packages", metadata)
    const period = row.downloads_period
    const metric = period === "last-month" ? "downloads_last_month" :
      registry === "crates" || period === "total" ? "downloads_all_time" : "downloads_period_unspecified"
    return rankRow(row.name, row.downloads, metric, metadata)
  })
}

function goRankingFallback(client: HttpClient): Promise<SourceResult<RankedRow[]>> {
  return client.get("https://shape-of-go.pages.dev/data/search.json", (body) => {
    const rows: unknown = JSON.parse(body)
    if (!Array.isArray(rows)) throw new Error("Expected Shape of Go ranking rows")
    return rows.slice(0, RANK_LIMIT).map((row: unknown) => {
      if (!Array.isArray(row)) throw new Error("Expected Shape of Go ranking row")
      return rankRow(row[0], row[2], "direct_dependent_modules")
    })
  })
}

export async function readPackageRanking(client: HttpClient, registry: PackageEcosystem) {
  const rows: RankedPackage[] = []
  const errors: SourceError[] = []
  const sources: Evidence[] = []
  const pages = registry === "pypi" ? 1 : RANK_LIMIT / PER_PAGE
  for (let page = 1; page <= pages; page++) {
    const result = await client.get(pageUrl(registry, page), (body) => readPage(registry, body))
    if ("error" in result) {
      errors.push(result.error)
      break
    }
    sources.push(result.evidence)
    for (const row of result.value) rows.push({ ...row, rank: rows.length + 1, evidence: result.evidence })
    if (result.value.length < PER_PAGE) break
  }
  if (registry === "go" && rows.length === 0) {
    const result = await goRankingFallback(client)
    if ("error" in result) errors.push(result.error)
    else {
      sources.push(result.evidence)
      for (const row of result.value) rows.push({ ...row, rank: rows.length + 1, evidence: result.evidence })
    }
  }
  return { rows, sources, errors }
}
