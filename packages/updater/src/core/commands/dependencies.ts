import type { DirectDependency } from "../../../../../scripts/product"
import { calendarDate, type Entry } from "../../../../../scripts/schema"
import { HttpClient } from "../http"
import { packageCoordinate } from "../map"
import { sameValue } from "../patch"
import { homebrewDependencies, homebrewFormula, isHomebrewFormulaEvidence } from "../sources/homebrew"
import { registryDependencies } from "../sources/registries"
import { compareText, type Evidence, type RunDeps, type RunInput, type RunResult, type SetChange } from "../types"

// A declaration may come from a manifest, provider documentation or a
// package archive. Only the registry metadata endpoint owns its old rows.
function registryDeclaration(previous: string, current: string) {
  if (previous === current) return true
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
      const retained = (entry.dependencies ?? []).filter((edge) =>
        (edge.basis && edge.basis !== "declared") ||
        (target.kind === "homebrew" && !isHomebrewFormulaEvidence(edge.source)) ||
        (target.kind === "registry" && !registryDeclaration(edge.source, source.url)))
      const phases = new Map((entry.dependencies ?? []).flatMap((edge) => edge.phase && edge.basis === "declared" &&
        edge.source !== source.url && !retained.includes(edge) ? [[`${edge.target} ${edge.constraint}`, edge] as const] : []))
      const reviewed = new Map((entry.dependencies ?? []).filter((edge) => edge.relationship && !retained.includes(edge))
        .map(({ target, relationship, scope }) => [target, { relationship, scope }]))
      const dependencies = [...retained, ...declared.map((edge) =>
        phases.get(`${edge.target} ${edge.constraint}`) ?? { ...edge, ...reviewed.get(edge.target) })].sort((a, b) =>
        compareText(a.target, b.target) || compareText(a.constraint, b.constraint))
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
      return { skipped: skipped(error instanceof Error ? error.message : String(error)) }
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
