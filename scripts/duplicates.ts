import { distributionCoordinate } from "./platforms"
import { isAppEcosystem, normalizeProductName as normalize } from "./identity"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { type CatalogItem, entryKey } from "./markdown"
import { isRecord } from "./schema"

const RELEASE = /(?:\s+|[-_])(?:v(?:ersion\s*)?)?\d+(?:[.\-]\d+)*(?:\s+\d{2}H[12])?(?:\s+LTS)?$/i

export function releaseName(name: string) {
  const match = RELEASE.exec(name)
  return match ? name.slice(0, match.index) : name
}

export function registryCoordinate(ecosystem: string, id: string): string | null {
  if (ecosystem === "pypi") return `pypi/${id.toLowerCase().replace(/[-_.]+/g, "-")}`
  if (["npm", "crates", "rubygems", "go"].includes(ecosystem)) return `${ecosystem}/${id}`
  return null
}

function upstream(url: string) {
  const value = new URL(url)
  value.hash = ""
  for (const key of value.searchParams.keys()) {
    if (key.startsWith("utm_")) value.searchParams.delete(key)
  }
  return value.href.replace(/\/$/, "")
}

type Match = { keys: [string, string]; rules: string[] }

export function duplicateMatches(items: CatalogItem[]): Match[] {
  const matches = new Map<string, Match>()
  function add(a: CatalogItem, b: CatalogItem, rule: string) {
    if (rule !== "registry coordinate" && rule !== "distribution identifier" && a.entry.ecosystem !== b.entry.ecosystem &&
      isAppEcosystem(a.entry.ecosystem) && isAppEcosystem(b.entry.ecosystem)) return
    const one = entryKey(a.entry)
    const two = entryKey(b.entry)
    const keys: [string, string] = one <= two ? [one, two] : [two, one]
    const key = keys.join(" ")
    const match = matches.get(key) ?? { keys, rules: [] }
    if (!match.rules.includes(rule)) match.rules.push(rule)
    matches.set(key, match)
  }
  function group(keyOf: (item: CatalogItem) => string | null, rule: string) {
    for (const [key, group] of Map.groupBy(items, keyOf)) {
      if (!key) continue
      group.forEach((item, i) => group.slice(i + 1).forEach((other) => add(item, other, rule)))
    }
  }
  group(({ entry }) => {
    if (entry.kind === "algorithm") return `algorithm:${normalize(entry.name)}`
    const name = releaseName(entry.name)
    if (entry.ecosystem !== "go" || !name.includes("/")) return normalize(name)
    return normalize(name.replace(/^go /i, "").replace(/(?:\/v\d+|\.v\d+)$/i, ""))
  }, "normalized product name")
  group(({ entry }) => entry.vendor && (entry.upstream_url || entry.docs_url)
    ? `${normalize(entry.vendor)} ${upstream(entry.upstream_url ?? entry.docs_url ?? "")}` : null, "same vendor and upstream URL")
  group(({ entry }) => entry.registry ?? registryCoordinate(entry.ecosystem, entry.id), "registry coordinate")
  const distributions = new Map<string, CatalogItem[]>()
  for (const item of items) {
    const coordinates = new Set((item.entry.distributions ?? []).map((distribution) => distributionCoordinate(distribution).toLowerCase()))
    for (const coordinate of coordinates) {
      const group = distributions.get(coordinate) ?? []
      for (const other of group) add(item, other, "distribution identifier")
      group.push(item)
      distributions.set(coordinate, group)
    }
  }
  group(({ entry }) => entry.ecosystem === "go"
    ? entry.id.replace(/(?:\/v\d+|\.v\d+)$/i, "") : null, "Go module release family")
  const byKey = new Map(items.map((item) => [entryKey(item.entry), item]))
  for (const item of items) {
    const { entry } = item
    if (!entry.parent) continue
    const parent = byKey.get(`${entry.ecosystem}/${entry.parent}`)
    const separator = entry.name.indexOf(":")
    const parentName = normalize(parent?.entry.name ?? "")
    const vendor = normalize(entry.vendor ?? "")
    const name = normalize(entry.name)
    if (parent && ((separator >= 0 && normalize(entry.name.slice(0, separator)) === parentName) ||
        (vendor && parentName.startsWith(vendor + " ") && name.startsWith(vendor + " ") &&
          !name.startsWith(parentName + " ")))) {
      add(item, parent, "repeated parent prefix")
    }
  }
  for (const [parent, group] of Map.groupBy(items, ({ entry }) => entry.parent
    ? `${entry.ecosystem}/${entry.parent}` : null)) {
    if (!parent) continue
    group.forEach((item, i) => {
      const name = normalize(releaseName(item.entry.name))
      for (const other of group.slice(i + 1)) {
        const otherName = normalize(releaseName(other.entry.name))
        if (name && (name === otherName ||
          (other.entry.name.includes(":") && otherName.startsWith(name + " ")) ||
          (item.entry.name.includes(":") && name.startsWith(otherName + " ")))) {
          add(item, other, "variant under the same parent")
        }
      }
    })
  }
  return [...matches.values()].toSorted((a, b) => a.keys.join(" ").localeCompare(b.keys.join(" ")))
}

export function duplicateDisplayNameProblems(items: CatalogItem[]): string[] {
  const names = Map.groupBy(items, ({ entry }) => entry.name.trim().toLowerCase())
  return [...names].flatMap(([name, group]) => group.length > 1
    ? [`Duplicate display name ${JSON.stringify(name)} in ${group.map(({ path }) => path).sort().join(", ")}`]
    : [])
}

export function duplicateProblems(root: string, items: CatalogItem[], { checkStaleExceptions = true } = {}) {
  const allowlist: unknown = JSON.parse(readFileSync(join(root, "scripts/duplicate-allowlist.json"), "utf8"))
  if (!isRecord(allowlist) || Object.values(allowlist).some((reason) =>
    typeof reason !== "string" || !reason.trim())) {
    throw new Error("duplicate-allowlist.json must map sorted pairs of entry keys to written reasons.")
  }
  const matches = duplicateMatches(items)
  const pairs = new Set(matches.map(({ keys }) => keys.join(" ")))
  return [
    ...matches.flatMap(({ keys, rules }) => Object.hasOwn(allowlist, keys.join(" ")) ? [] :
      [`${keys.join(" and ")}: possible duplicate (${rules.join(", ")})`]),
    ...(checkStaleExceptions ? Object.keys(allowlist).filter((pair) => !pairs.has(pair))
      .map((pair) => `${pair}: stale duplicate exception`) : []),
  ]
}
