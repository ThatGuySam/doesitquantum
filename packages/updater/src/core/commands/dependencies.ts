import { dependencyPhase, type DirectDependency } from "../../../../../scripts/product"
import { calendarDate, type Entry } from "../../../../../scripts/schema"
import { HttpClient } from "../http"
import { packageCoordinate } from "../map"
import { sameValue } from "../patch"
import { homebrewDependencies, homebrewFormula } from "../sources/homebrew"
import { registryDependencies } from "../sources/registries"
import { compareText, type Evidence, type RunDeps, type RunInput, type RunResult, type SetChange } from "../types"

// A declaration may come from a manifest, provider documentation or a
// package archive. Only the registry metadata endpoint owns its old rows.
function registryDeclaration(previous: string, current: string) {
  if (previous === current) return true
  // npm metadata has used both literal and encoded scope separators.
  // The endpoint pattern below still excludes tarballs and unrelated documents.
  if (current.startsWith("https://registry.npmjs.org/%40")) {
    previous = previous.replace(/^https:\/\/registry\.npmjs\.org\/(?:@|%40)([\w.-]+)(?:\/|%2[fF])/,
      "https://registry.npmjs.org/%40$1%2F")
  }
  // The sparse index has one URL for all versions. Older exports used
  // the version-specific crates.io API for the same package.
  if (current.startsWith("https://index.crates.io/")) {
    const legacy = previous.match(/^https:\/\/crates\.io\/api\/v1\/crates\/([^/]+)\/\d[-+.\w%]*\/dependencies$/)
    return legacy?.[1]?.toLowerCase() === current.split("/").at(-1)
  }
  const patterns = [
    /^https:\/\/registry\.npmjs\.org\/[^/]+\/\d+\.\d+\.\d+[-+.\w%]*$/,
    /^https:\/\/pypi\.org\/pypi\/[^/]+\/\d[-+.\w%]*\/json$/,
    /^https:\/\/rubygems\.org\/api\/v2\/rubygems\/[^/]+\/versions\/\d[-.\w]*\.json$/,
    /^https:\/\/proxy\.golang\.org\/.+\/@v\/v\d[-+.\w%]*\.mod$/,
  ]
  const parent = (url: string) => url.slice(0, url.replace(/\/json$/, "").lastIndexOf("/"))
  return patterns.some((pattern) => pattern.test(current) && pattern.test(previous) && parent(previous) === parent(current))
}

function refreshDeclarations(previous: DirectDependency[], declared: DirectDependency[], source: string) {
  const retained: DirectDependency[] = []
  const replaced: DirectDependency[] = []
  for (const edge of previous) {
    // Omitted basis means declared. A formula, like a registry endpoint, owns only its own rows.
    if ((edge.basis ?? "declared") === "declared" && registryDeclaration(edge.source, source)) replaced.push(edge)
    else retained.push(edge)
  }
  const prior = Map.groupBy(replaced, (edge) => edge.target)
  const incoming = Map.groupBy(declared, (edge) => edge.target)
  for (const edge of declared) {
    const candidates = prior.get(edge.target) ?? []
    const next = incoming.get(edge.target) ?? []
    const variants = next.filter((row) => row.constraint === edge.constraint)
    let exact = candidates.filter((row) => row.constraint === edge.constraint)
    // Splitting a declaration must not copy a runtime review onto a build or optional variant.
    if (variants.length > 1) {
      const matches = (row: DirectDependency, variant: DirectDependency) =>
        row.usage === variant.usage && (!variant.phase || dependencyPhase(row) === variant.phase)
      if (exact.some((row) => (row.scope || row.relationship || (!edge.phase && row.phase)) &&
        !variants.some((variant) => matches(row, variant)))) {
        throw new Error(`Conflicting dependency annotations for ${edge.target}`)
      }
      exact = exact.filter((row) => matches(row, edge))
    }
    // Carry a reviewed role across a changed constraint only for a one-to-one match.
    const review = exact[0] ?? (candidates.length === 1 && next.length === 1 ? candidates[0] : undefined)
    // A phase inferred from a PyPI extra name is weaker than a review of this exact declaration.
    const keepPhase = !edge.phase || (edge.phase === "build" && edge.target.startsWith("pypi/"))
    const ambiguous = !review && candidates.some((row) =>
      (row.relationship || row.scope) && !next.some((item) => item.constraint === row.constraint))
    if (ambiguous || exact.some((row) => row.relationship !== review?.relationship || row.scope !== review?.scope ||
      (keepPhase && row.phase !== review?.phase))) {
      throw new Error(`Conflicting dependency annotations for ${edge.target}`)
    }
    // The latest declaration owns its URL, usage and any explicit phase.
    retained.push({ ...edge,
      ...(keepPhase && exact[0]?.phase && { phase: exact[0].phase }),
      ...(review?.relationship && { relationship: review.relationship }),
      ...(review?.scope && { scope: review.scope }),
    })
  }
  return retained.sort((a, b) => compareText(a.target, b.target) || compareText(a.constraint, b.constraint))
}

export function dependencyTarget(entry: Entry, key: string) {
  if (entry.priority === "low") return null
  const version = entry.latest_known_version
  const coordinate = entry.registry ? packageCoordinate(entry) : null
  if (coordinate && version) return { kind: "registry" as const, ...coordinate, version }
  const formula = entry.ecosystem === "tool" ? homebrewFormula(key) : undefined
  return formula ? { kind: "homebrew" as const, formula } : null
}

export async function updateDependencies(input: RunInput<{ ecosystem?: string }>, deps: RunDeps): Promise<RunResult> {
  if (!calendarDate(input.date)) throw new Error("Expected a run date in YYYY-MM-DD format")
  const client = new HttpClient(deps)
  const entries = input.catalog.flatMap((item) => {
    if ((input.options?.ecosystem && item.entry.ecosystem !== input.options.ecosystem) ||
      (input.cursor !== undefined && item.key <= input.cursor)) return []
    const target = dependencyTarget(item.entry, item.key)
    return target ? [{ ...item, target }] : []
  }).sort((a, b) => compareText(a.key, b.key))
  const batch = entries.slice(0, input.limit ?? entries.length)
  const results = await Promise.all(batch.map(async ({ key, entry, path, target }) => {
    const skipped = (reason: string) => ({ key, reason })
    function propose(declared: DirectDependency[], version: string, method: string, source: Evidence) {
      const dependencies = refreshDeclarations(entry.dependencies ?? [], declared, source.url)
      if (sameValue(dependencies, entry.dependencies)) return { success: true, skipped: skipped("same dependencies") }
      const expect: SetChange["expect"] = { dependencies: entry.dependencies ?? null }
      if (target.kind === "registry") {
        expect.registry = entry.registry
        expect.latest_known_version = version
      }
      const taggedVersion = version.startsWith("v") ? version : `v${version}`
      const change: SetChange = { op: "set", key, path, expect, fields: { dependencies }, method, evidence: [source],
        changelog: { type: "corrected", summary: `Record declared dependencies for ${taggedVersion}.` } }
      return { success: true, change }
    }
    try {
      if (target.kind === "homebrew") {
        const result = await homebrewDependencies(client, target.formula)
        if ("error" in result) return { error: result.error }
        return propose(result.value.dependencies, result.value.version, "homebrew-formula-dependencies", result.evidence)
      }
      const result = await registryDependencies[target.ecosystem](client, target.name, target.version)
      if ("error" in result) return { error: result.error }
      return propose(result.value, target.version, `${target.ecosystem}-declared-dependencies`, result.evidence)
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error)
      // This mapped package has a release, but its containing module does not identify its dependencies.
      if (target.kind === "registry" && target.ecosystem === "go" && target.name === "golang.org/x/crypto/ssh") {
        return { skipped: skipped(message) }
      }
      // HTTP failures already have their own receipts. Local failures have no remote URL or status.
      return { error: { host: "local", url: path, status: null, message: `${key}: ${message}` } }
    }
  }))
  return {
    changes: results.flatMap((result) => "change" in result && result.change ? [result.change] : []).sort((a, b) => compareText(a.path, b.path)),
    errors: results.flatMap((result) => "error" in result && result.error ? [result.error] : []),
    skipped: results.flatMap(({ skipped }) => skipped ? [skipped] : []),
    sources_succeeded: results.filter((result) => "success" in result && result.success).length,
    cursor: batch.length < entries.length ? batch.at(-1)?.key ?? null : null,
  }
}
