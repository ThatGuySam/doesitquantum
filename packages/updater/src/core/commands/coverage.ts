import { nonEmpty } from "../../../../../scripts/schema"
import { containingGoModule, entryIdentities, normalizeKey, packageCoordinate } from "../map"
import { compareText, type CatalogInput } from "../types"
import { dependencyTarget } from "./dependencies"
import { maintenanceReview, type ReviewOptions } from "./maintenance"
import { versionTarget } from "./versions"

type Command = "update versions" | "update dependencies" | "discover apps"

export function catalogCoverage(catalog: CatalogInput[], options: ReviewOptions = {}) {
  const eligible = catalog.filter(({ entry }) => entry.priority !== "low")
  const counts = { entries: eligible.length, automated: 0, agent: 0 }
  const commands: Record<Command, number> = { "update versions": 0, "update dependencies": 0, "discover apps": 0 }
  const ecosystems = new Map<string, { entries: number; automated: number; agent: number }>()
  const subpackages: { key: string; module: string }[] = []
  const entries = eligible.sort((a, b) => compareText(a.key, b.key)).map(({ entry, key }) => {
    const available: Command[] = []
    if (entry.ecosystem === "go") {
      const coordinate = packageCoordinate(entry)
      const parent = coordinate && containingGoModule(coordinate.name)
      if (parent) subpackages.push({ key, module: `go/${parent}` })
    }
    if (versionTarget(entry)) available.push("update versions")
    if (dependencyTarget(entry, key)) available.push("update dependencies")
    if (entry.distributions?.length) available.push("discover apps")
    const ecosystem = ecosystems.get(entry.ecosystem) ?? { entries: 0, automated: 0, agent: 0 }
    ecosystems.set(entry.ecosystem, ecosystem)
    ecosystem.entries++
    const route = available.length ? "automated" : "agent"
    counts[route]++
    ecosystem[route]++
    for (const command of available) commands[command]++
    return { key, commands: available.length ? available : ["agent"] }
  })
  // A declaration can cover optional code. Surface leads without inferring a rating.
  const applicable = new Set(catalog.flatMap(({ entry }) =>
    entry.applicability?.value === "applicable" ? entryIdentities(entry) : []))
  const required = new Set(catalog.flatMap(({ entry }) =>
    entry.scopes?.flatMap(scope => scope.requirements.flatMap(edge => "target" in edge ? [normalizeKey(edge.target)] : [])) ?? []))
  const review = { subpackages, applicability: [] as string[], suppliers: [] as string[], ...maintenanceReview(catalog, options) }
  for (const { entry, key } of catalog) {
    if (entry.applicability?.value === "not-applicable" && entry.dependencies?.some(edge =>
      // A reviewed context note can isolate a local import within a network-capable module.
      !(edge.relationship === "context" && nonEmpty(edge.scope)) &&
      (edge.usage === "runtime" || edge.phase === "build" || edge.phase === "both") &&
      applicable.has(normalizeKey(edge.target)))) review.applicability.push(key)
    if (entry.uses_public_key_crypto === "indirect" && !entry.scopes?.some(scope => scope.requirements.length) &&
      [entry.key_exchange, entry.signatures].every(axis => ["unknown", "needs-info"].includes(axis?.status ?? "")) &&
      entryIdentities(entry).some(id => required.has(id))) review.suppliers.push(key)
  }
  review.applicability.sort(compareText)
  review.suppliers.sort(compareText)
  return { review, counts, commands, ecosystems: Object.fromEntries([...ecosystems].sort(([a], [b]) => compareText(a, b))), entries }
}
