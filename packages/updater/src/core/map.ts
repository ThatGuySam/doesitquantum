import { distributionCoordinate } from "../../../../scripts/platforms"
import { isCatalogId } from "../../../../scripts/identity"
import { entryKey } from "../../../../scripts/entry-text"
import type { Entry } from "../../../../scripts/schema"

export const PACKAGE_ECOSYSTEMS = ["npm", "crates", "pypi", "rubygems", "go"] as const
export type PackageEcosystem = typeof PACKAGE_ECOSYSTEMS[number]

export function isPackageEcosystem(value: unknown): value is PackageEcosystem {
  return PACKAGE_ECOSYSTEMS.some((ecosystem) => ecosystem === value)
}

export function normalizeName(ecosystem: string, name: string): string {
  const folded = name.trim().toLowerCase()
  if (ecosystem === "pypi") return folded.replace(/[-_.]+/g, "-")
  if (ecosystem === "crates") return folded.replaceAll("_", "-")
  return folded
}

export function isGoModulePath(name: string): boolean {
  if (!isCatalogId(name, "go")) return false
  // A module can live at a domain root, e.g. go.opencensus.io.
  if (!name.includes("/")) return /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/.test(name)
  return /^[a-z0-9.-]+\.[a-z0-9-]+\//i.test(name)
}

// A module can publish a package's version without describing that package's own imports.
export function containingGoModule(name: string): string | undefined {
  return name === "golang.org/x/crypto/ssh" ? "golang.org/x/crypto" : undefined
}

export function packageCoordinate(entry: Entry): { ecosystem: PackageEcosystem; name: string } | null {
  const { ecosystem } = entry
  if (!isPackageEcosystem(ecosystem)) return null
  const prefix = `${ecosystem}/`
  if (entry.registry && !entry.registry.startsWith(prefix)) return null
  const name = entry.registry ? entry.registry.slice(prefix.length) : entry.id
  return ecosystem === "go" && !isGoModulePath(name) ? null : { ecosystem, name }
}

export function normalizeKey(key: string): string {
  const slash = key.indexOf("/")
  return `${key.slice(0, slash)}/${normalizeName(key.slice(0, slash), key.slice(slash + 1))}`
}

export function entryIdentities(entry: Entry): string[] {
  const coordinates = [entryKey(entry), ...entry.aliases ?? []]
  if (entry.registry) coordinates.push(entry.registry)
  coordinates.push(...(entry.distributions ?? []).map(distributionCoordinate))
  for (const version of entry.versions ?? []) {
    if (version.registry) coordinates.push(version.registry)
  }
  const identities = coordinates.map(normalizeKey)
  identities.push(normalizeKey(`${entry.ecosystem}/${entry.name}`))
  return identities
}
