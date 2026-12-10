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

export function packageCoordinate(entry: Entry): { ecosystem: PackageEcosystem; name: string } | null {
  if (!isPackageEcosystem(entry.ecosystem)) return null
  if (!entry.registry) return { ecosystem: entry.ecosystem, name: entry.id }
  const prefix = `${entry.ecosystem}/`
  return entry.registry.startsWith(prefix) ? { ecosystem: entry.ecosystem, name: entry.registry.slice(prefix.length) } : null
}

export function normalizeKey(key: string): string {
  const slash = key.indexOf("/")
  return `${key.slice(0, slash)}/${normalizeName(key.slice(0, slash), key.slice(slash + 1))}`
}

export function entryIdentities(entry: Entry): string[] {
  const coordinates = [entryKey(entry), ...entry.aliases ?? []]
  if (entry.registry) coordinates.push(entry.registry)
  for (const version of entry.versions ?? []) {
    if (version.registry) coordinates.push(version.registry)
  }
  const identities = coordinates.map(normalizeKey)
  identities.push(normalizeKey(`${entry.ecosystem}/${entry.name}`))
  return identities
}
