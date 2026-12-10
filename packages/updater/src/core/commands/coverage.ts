import { isAppStoreEcosystem } from "../../../../../scripts/identity"
import { compareText, type CatalogInput } from "../types"
import { dependencyTarget } from "./dependencies"
import { versionTarget } from "./versions"

type Command = "update versions" | "update dependencies" | "discover apps"

export function catalogCoverage(catalog: CatalogInput[]) {
  const counts = { entries: catalog.length, automated: 0, agent: 0 }
  const commands: Record<Command, number> = { "update versions": 0, "update dependencies": 0, "discover apps": 0 }
  const ecosystems = new Map<string, { entries: number; automated: number; agent: number }>()
  const entries = catalog.toSorted((a, b) => compareText(a.key, b.key)).map(({ entry, key }) => {
    const available: Command[] = []
    if (versionTarget(entry)) available.push("update versions")
    if (dependencyTarget(entry, key)) available.push("update dependencies")
    if (isAppStoreEcosystem(entry.ecosystem) && entry.registry &&
      new RegExp(`^${entry.ecosystem}/[1-9]\\d{0,15}$`).test(entry.registry)) available.push("discover apps")
    const ecosystem = ecosystems.get(entry.ecosystem) ?? { entries: 0, automated: 0, agent: 0 }
    ecosystems.set(entry.ecosystem, ecosystem)
    ecosystem.entries++
    const route = available.length ? "automated" : "agent"
    counts[route]++
    ecosystem[route]++
    for (const command of available) commands[command]++
    return { key, commands: available.length ? available : ["agent"] }
  })
  return { counts, commands, ecosystems: Object.fromEntries([...ecosystems].sort(([a], [b]) => compareText(a, b))), entries }
}
