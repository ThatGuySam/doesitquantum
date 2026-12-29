import { entryFile } from "../../../../../scripts/entry-text"
import { catalogKey, plainSentence } from "../../../../../scripts/product"
import { calendarDate, entryProblems } from "../../../../../scripts/schema"
import { classifyPackage } from "../classify"
import { HttpClient, sha256 } from "../http"
import { entryIdentities, isPackageEcosystem, normalizeKey, normalizeName, type PackageEcosystem } from "../map"
import { crateDescription } from "../sources/crates"
import { readPackageRanking, type RankedPackage } from "../sources/ecosystems"
import { registryDependencies, registryLatest } from "../sources/registries"
import { packageEntry } from "../template"
import { compareText, type AddEntryChange, type Evidence, type RunDeps, type RunInput, type RunResult } from "../types"

const RANKING_LABELS: Record<PackageEcosystem, string> = {
  npm: "the npm downloads ranking", crates: "the crates.io downloads ranking",
  pypi: "the PyPI downloads ranking", rubygems: "the RubyGems downloads ranking", go: "the Go dependents ranking",
}

function rankingIdentity(key: string): string {
  const normalized = normalizeKey(key)
  return normalized.startsWith("go/") ? normalized.replace(/(?:\/v\d+|\.v\d+)$/, "") : normalized
}

function descriptionSentence(description: string | undefined): string | null {
  const sentence = description?.replace(/\s+/g, " ").trim().split(/(?<=[.!?]) (?=[A-Z])/)[0]
  if (!sentence || /\b(?:post[- ]quantum|quantum[- ]safe|not applicable|needs (?:setup|info))\b/i.test(sentence)) return null
  const punctuated = /[.!?]$/.test(sentence) ? sentence : `${sentence}.`
  return plainSentence(punctuated) ? punctuated : null
}

export async function discoverPackages(input: RunInput<{ registry: PackageEcosystem; count?: number }>, deps: RunDeps): Promise<RunResult> {
  const { date, options } = input
  if (!calendarDate(date)) throw new Error("Expected a run date in YYYY-MM-DD format")
  if (!options || !isPackageEcosystem(options.registry)) throw new Error("Expected a package registry")
  const { registry: ecosystem } = options
  const count = Math.min(options.count ?? 100, input.limit ?? Infinity)
  const afterRank = Number(input.cursor ?? 0)
  if (!Number.isSafeInteger(count) || count < 1 || !Number.isSafeInteger(afterRank) || afterRank < 0) {
    throw new Error("Expected a positive count and nonnegative rank cursor")
  }

  const client = new HttpClient(deps)
  const { rows, sources, errors, complete } = await readPackageRanking(client, ecosystem)
  const known = new Set(input.catalog.flatMap(({ entry }) => entryIdentities(entry).map(rankingIdentity)))
  const applicable = new Set(input.catalog.flatMap(({ entry }) =>
    entry.applicability?.value === "not-applicable" ? [] : entryIdentities(entry)))
  const changes: RunResult["changes"] = []
  const skipped: RunResult["skipped"] = []
  const method = `${ecosystem}-ranking`
  let sources_succeeded = sources.length
  let lastRank = afterRank

  async function propose(row: RankedPackage, id: string, key: string): Promise<AddEntryChange | string | null> {
    const latest = await registryLatest[ecosystem](client, row.name, true)
    if ("error" in latest) {
      errors.push(latest.error)
      return null
    }
    sources_succeeded++
    if (latest.value.skipped) return latest.value.skipped
    const { version, upstream, keywords } = latest.value
    const evidence: Evidence[] = [row.evidence, latest.evidence, ...(latest.relatedEvidence ?? [])]
    let dependencies = latest.value.dependencies
    if (!dependencies) {
      const declared = await registryDependencies[ecosystem](client, row.name, version)
      if ("error" in declared) errors.push(declared.error)
      else {
        dependencies = declared.value
        sources_succeeded++
        if (declared.evidence.url !== latest.evidence.url) evidence.push(declared.evidence)
      }
    }
    const latestDescription = descriptionSentence(latest.value.description)
    let description = latestDescription ?? descriptionSentence(row.description)
    let descriptionSource = latestDescription ? latest.evidence.url : row.evidence.url
    let classificationText = latest.value.description ?? row.description
    if (ecosystem === "crates") {
      const publication = await crateDescription(client, row.name, version)
      if ("error" in publication) {
        errors.push(publication.error)
        return null
      }
      sources_succeeded++
      evidence.push(publication.evidence)
      description = descriptionSentence(publication.value)
      classificationText = publication.value
      descriptionSource = publication.evidence.url
    }
    const upstream_url = upstream ?? row.upstream
    const entry = packageEntry({
      id, name: row.name, ecosystem, date, description,
      description_source: description ? descriptionSource : null,
      latest_known_version: version, latest_known_version_source: latest.evidence.url,
      ...(upstream_url ? { upstream_url } : {}), ...(dependencies ? { dependencies } : {}),
      ...classifyPackage({
        name: row.name, description: classificationText,
        keywords: [...row.keywords ?? [], ...keywords ?? []], dependencies, installScript: latest.value.installScript,
      }, applicable),
    })
    const problems = entryProblems(entry)
    if (problems.length) return problems.join("; ")
    return { op: "add-entry", key, path: entryFile(entry), entry, method, evidence,
      changelog: { type: "added", summary: `Add from ${RANKING_LABELS[ecosystem]}.` } }
  }

  for (const row of rows) {
    if (row.rank <= afterRank) continue
    if (changes.length === count) break
    lastRank = row.rank
    const id = ecosystem === "pypi" ? normalizeName(ecosystem, row.name) : ecosystem === "go" ? row.name : row.name.toLowerCase()
    const key = `${ecosystem}/${id}`
    if (!catalogKey(key)) {
      skipped.push({ key, reason: "invalid catalog key" })
      continue
    }
    const identity = rankingIdentity(key)
    if (known.has(identity)) {
      skipped.push({ key, reason: "already cataloged" })
      continue
    }
    try {
      const result = await propose(row, id, key)
      if (typeof result === "string") skipped.push({ key, reason: result })
      else if (result) {
        changes.push(result)
        known.add(identity)
      }
    } catch (error) {
      skipped.push({ key, reason: error instanceof Error ? error.message : String(error) })
    }
  }
  // Keep candidates from verified pages, but never replace a dated snapshot with a partial ranking.
  if (rows.length && complete) {
    const items = rows.map(({ rank, name, metric, value }) => ({ rank, name, metric, value }))
    const snapshot = {
      feed_url: sources[0].url, retrieved_at: sources.at(-1)?.retrieved_at,
      sha256: await sha256(new TextEncoder().encode(JSON.stringify(items))), sources, items,
    }
    changes.push({ op: "write-file", key: `${ecosystem}/rankings`, path: `lists/registries/${ecosystem}/${date}.json`,
      content: `${JSON.stringify(snapshot, null, 2)}\n`, evidence: sources, method })
  }
  return { changes: changes.sort((a, b) => compareText(a.path, b.path)), skipped, errors,
    cursor: rows.some(({ rank }) => rank > lastRank) ? String(lastRank) : null, sources_succeeded }
}
