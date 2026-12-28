import { nonEmpty } from "../../../../../scripts/schema"
import type { HttpClient, SourceResult } from "../http"
import type { PackageEcosystem } from "../map"
import type { Evidence, SourceError } from "../types"
import { sourceMetadata, type Metadata } from "./metadata"
import { record } from "./release"

// Each size divides the one before it, so a smaller page stays aligned with the ranks already read.
const PAGE_SIZES = [100, 50, 10, 5, 1]
// Ecosyste.ms RubyGems bodies read on 2026-12-14 put every 50-row page for ranks 1-300 over the response cap
// (pages 2-6 were 4,746,250-5,870,840 bytes and page 1 was above 8,388,608). Every 10-row page was 432,714-3,642,743
// bytes, so starting at ten reads the 300 ranks in thirty requests without first downloading a body it must discard.
const FIRST_PAGE_SIZE: Partial<Record<PackageEcosystem, number>> = { rubygems: 10 }
const MAX_PAGE_REQUESTS = 40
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

function pageUrl(registry: PackageEcosystem, size: number, page: number): string {
  if (registry === "pypi") return "https://hugovk.dev/top-pypi-packages/top-pypi-packages-30-days.min.json"
  if (registry === "crates") return `https://crates.io/api/v1/crates?sort=downloads&per_page=${size}&page=${page}`
  const source = { npm: "npmjs.org", rubygems: "rubygems.org", go: "proxy.golang.org" }[registry]
  const sort = registry === "go" ? "dependent_packages_count" : "downloads"
  return `https://packages.ecosyste.ms/api/v1/registries/${source}/packages?sort=${sort}&order=desc&per_page=${size}&page=${page}`
}

function readPage(registry: PackageEcosystem, body: string, size: number): RankedRow[] {
  const payload: unknown = JSON.parse(body)
  const rows = registry === "crates" ? record(payload).crates : registry === "pypi" ? record(payload).rows : payload
  if (!Array.isArray(rows)) throw new Error("Expected package ranking rows")
  // A paged source that ignores per_page would shift every later rank. Fail closed instead of truncating.
  if (registry !== "pypi" && rows.length > size) throw new Error(`Expected at most ${size} package ranking rows, got ${rows.length}`)
  return rows.slice(0, registry === "pypi" ? RANK_LIMIT : size).map((raw: unknown) => {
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

function distinctRows(rows: RankedRow[], names: Set<string>) {
  for (const { name } of rows) {
    if (names.has(name)) throw new Error(`Repeated package in ranking: ${name}`)
    names.add(name)
  }
  return rows
}

function goRankingFallback(client: HttpClient): Promise<SourceResult<RankedRow[]>> {
  return client.get("https://shape-of-go.pages.dev/data/search.json", (body) => {
    const rows: unknown = JSON.parse(body)
    if (!Array.isArray(rows)) throw new Error("Expected Shape of Go ranking rows")
    const ranked = rows.slice(0, RANK_LIMIT).map((row: unknown) => {
      if (!Array.isArray(row)) throw new Error("Expected Shape of Go ranking row")
      return rankRow(row[0], row[2], "direct_dependent_modules")
    })
    return distinctRows(ranked, new Set())
  })
}

export async function readPackageRanking(client: HttpClient, registry: PackageEcosystem) {
  const rows: RankedPackage[] = []
  const errors: SourceError[] = []
  const sources: Evidence[] = []
  const names = new Set<string>()
  const oversize = new Map<number, number>()
  const first = PAGE_SIZES.indexOf(FIRST_PAGE_SIZE[registry] ?? PAGE_SIZES[0]!)
  let step = first
  for (let requests = 0; rows.length < RANK_LIMIT; requests++) {
    const size = PAGE_SIZES[step]!
    const url = pageUrl(registry, size, rows.length / size + 1)
    if (requests === MAX_PAGE_REQUESTS) {
      errors.push({ host: new URL(url).hostname, url, status: null, message: `Package ranking stopped after ${MAX_PAGE_REQUESTS} page requests` })
      break
    }
    const result = await client.get(url, (body) => distinctRows(readPage(registry, body, size), names))
    if ("error" in result) {
      // The response cap stays fixed. A page over the cap is read again from the same rank at the next smaller size.
      if (registry !== "pypi" && result.error.kind === "body-limit" && step < PAGE_SIZES.length - 1) {
        oversize.set(size, (oversize.get(size) ?? 0) + 1)
        step++
        continue
      }
      errors.push(result.error)
      break
    }
    sources.push(result.evidence)
    for (const row of result.value) rows.push({ ...row, rank: rows.length + 1, evidence: result.evidence })
    if (registry === "pypi" || result.value.length < size) break
    // Try each larger size again at its next aligned boundary. After a second overflow stay small.
    const larger = PAGE_SIZES[step - 1]
    if (step > first && larger && oversize.get(larger) === 1 && rows.length % larger === 0) step--
  }
  let complete = !errors.length
  if (registry === "go" && rows.length === 0) {
    const result = await goRankingFallback(client)
    if ("error" in result) {
      errors.push(result.error)
      complete = false
    } else {
      sources.splice(0, sources.length, result.evidence)
      complete = true
      for (const row of result.value) rows.push({ ...row, rank: rows.length + 1, evidence: result.evidence })
    }
  }
  return { rows, sources, errors, complete }
}
