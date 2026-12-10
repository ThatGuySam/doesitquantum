import { dependencyTargetKey, type DirectDependency } from "../../../../../scripts/product"
import type { HttpClient } from "../http"
import homebrewMap from "./homebrew-map.json"
import { sortedDependencies } from "./metadata"
import { record, release } from "./release"

const HOST = "https://formulae.brew.sh"
const tokens = /^[a-z\d][a-z\d@._+-]*$/i
const toolFormula: Readonly<Record<string, string>> = homebrewMap.tools
const catalogDependency: Readonly<Record<string, string>> = homebrewMap.dependencies

export function homebrewFormula(key: string): string | undefined {
  return Object.hasOwn(toolFormula, key) ? toolFormula[key] : undefined
}

export function homebrewUrl(kind: "formula" | "cask", token: string): string {
  if (!tokens.test(token)) throw new Error("Invalid Homebrew token")
  return `${HOST}/api/${kind}/${token}.json`
}

export function homebrewDependencies(client: HttpClient, formula: string) {
  const url = homebrewUrl("formula", formula)
  return client.get(url, (body) => {
    const row = record(JSON.parse(body))
    const version = record(row.versions).stable
    if (row.name !== formula || typeof version !== "string" || !version || !Array.isArray(row.dependencies)) {
      throw new Error("Formula metadata is missing the requested stable release or runtime dependencies")
    }
    const edges = row.dependencies.map((name: unknown): DirectDependency => {
      if (typeof name !== "string" || !tokens.test(name)) throw new Error("Invalid Homebrew dependency name")
      const target = (Object.hasOwn(catalogDependency, name) ? catalogDependency[name] : undefined) ?? `homebrew/${name}`
      if (!dependencyTargetKey(target)) throw new Error("Invalid Homebrew dependency target")
      return { target, constraint: "*", usage: "runtime", source: url, basis: "declared" }
    })
    return { version, dependencies: sortedDependencies(edges) }
  })
}

export function isHomebrewFormulaEvidence(source: string): boolean {
  return source.startsWith(`${HOST}/api/formula/`)
}

export function homebrewLatest(client: HttpClient, kind: "formula" | "cask", token: string) {
  return client.get(homebrewUrl(kind, token), (body) => {
    const row = record(JSON.parse(body))
    if ((kind === "formula" ? row.name : row.token) !== token) throw new Error("Homebrew metadata does not match the requested token")
    const value = kind === "formula" ? record(row.versions).stable : row.version
    const version = kind === "cask" && typeof value === "string" ? value.split(",", 1)[0] : value
    return release(version)
  })
}
