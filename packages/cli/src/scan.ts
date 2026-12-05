import { lstatSync, readdirSync, readFileSync } from "node:fs"
import { basename, join, relative } from "node:path"
import type { Entry, Status } from "./types"
import { assessEntry, statusAtVersion } from "./verdict"

interface Dependency {
  ecosystem: string
  name: string
  /** The version or range as written. Null when the manifest gives none. */
  version: string | null
  /** True when the version is exact (a lockfile or a pin), false for a range. */
  exact: boolean
  file: string
}

export interface Finding {
  dependency: Dependency
  entry: Entry
  keyExchange: Status
  signatures: Status
  dependencies?: Status
}

export interface ScanReport {
  root: string
  files: string[]
  dependencies: number
  findings: Finding[]
  /** Dependencies the catalog has no entry for. Unlisted means unknown, never safe. */
  unlisted: Dependency[]
}

const SKIP_DIRS = new Set(["node_modules", ".git", "target", "dist", "build", "vendor", ".venv"])
const MAX_FILES = 2000

function readJson(path: string): unknown {
  try {
    return JSON.parse(readFileSync(path, "utf8"))
  } catch {
    return null
  }
}

function record(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : {}
}

function parsePackageJson(path: string, file: string): Dependency[] {
  const manifest = record(readJson(path))
  const found: Dependency[] = []
  for (const section of ["dependencies", "devDependencies", "optionalDependencies"]) {
    for (const [name, range] of Object.entries(record(manifest[section]))) {
      if (typeof range !== "string") continue
      found.push({ ecosystem: "npm", name, version: range, exact: /^\d/.test(range), file })
    }
  }
  return found
}

function parsePackageLock(path: string, file: string): Dependency[] {
  const lock = record(readJson(path))
  const found: Dependency[] = []
  for (const [key, value] of Object.entries(record(lock["packages"]))) {
    const marker = "node_modules/"
    const at = key.lastIndexOf(marker)
    const version = record(value)["version"]
    if (at === -1 || typeof version !== "string") continue
    found.push({
      ecosystem: "npm",
      name: key.slice(at + marker.length),
      version,
      exact: true,
      file,
    })
  }
  return found
}

/** Reads `name = "1.2"` and `name = { version = "1.2" }` lines under dependency tables. */
function parseCargoToml(text: string, file: string): Dependency[] {
  const found: Dependency[] = []
  let inDependencies = false
  for (const raw of text.split("\n")) {
    const line = raw.trim()
    if (line.startsWith("[")) {
      inDependencies = /^\[(.*\.)?(dev-|build-)?dependencies\]$/.test(line)
      continue
    }
    if (!inDependencies) continue
    const match = /^([A-Za-z0-9_-]+)\s*=\s*(.+)$/.exec(line)
    if (match === null || match[1] === undefined || match[2] === undefined) continue
    const version = /"([^"]+)"/.exec(/version\s*=\s*"[^"]+"/.exec(match[2])?.[0] ?? match[2])
    found.push({
      ecosystem: "crates",
      name: match[1],
      version:
        match[2].startsWith('"') || match[2].includes("version") ? (version?.[1] ?? null) : null,
      exact: false,
      file,
    })
  }
  return found
}

function parseCargoLock(text: string, file: string): Dependency[] {
  const found: Dependency[] = []
  const pattern = /\[\[package\]\]\s*\nname = "([^"]+)"\s*\nversion = "([^"]+)"/g
  for (const match of text.matchAll(pattern)) {
    if (match[1] === undefined || match[2] === undefined) continue
    found.push({ ecosystem: "crates", name: match[1], version: match[2], exact: true, file })
  }
  return found
}

function parseRequirements(text: string, file: string): Dependency[] {
  const found: Dependency[] = []
  for (const raw of text.split("\n")) {
    const line = raw.split("#")[0]?.trim() ?? ""
    if (line === "" || line.startsWith("-")) continue
    const match = /^([A-Za-z0-9._-]+)(?:\[[^\]]*\])?\s*(.*)$/.exec(line)
    if (match === null || match[1] === undefined) continue
    const constraint = match[2] ?? ""
    found.push({
      ecosystem: "pypi",
      name: match[1].toLowerCase().replaceAll("_", "-"),
      version: constraint === "" ? null : constraint,
      exact: constraint.startsWith("=="),
      file,
    })
  }
  return found
}

/** Reads the PEP 621 `dependencies = [ ... ]` array; other layouts are left to lockfiles. */
function parsePyproject(text: string, file: string): Dependency[] {
  const block = /^dependencies\s*=\s*\[([\s\S]*?)\]/m.exec(text)
  if (block === null || block[1] === undefined) return []
  const lines = [...block[1].matchAll(/"([^"]+)"/g)].map((match) => match[1] ?? "")
  return parseRequirements(lines.join("\n"), file)
}

function parseGemfile(text: string, file: string): Dependency[] {
  const found: Dependency[] = []
  for (const match of text.matchAll(/^\s*gem\s+["']([^"']+)["'](?:\s*,\s*["']([^"']+)["'])?/gm)) {
    if (match[1] === undefined) continue
    found.push({
      ecosystem: "rubygems",
      name: match[1],
      version: match[2] ?? null,
      exact: false,
      file,
    })
  }
  return found
}

function parseGoMod(text: string, file: string): Dependency[] {
  const found: Dependency[] = []
  const goVersion = /^go\s+(\d+(?:\.\d+)*)/m.exec(text)
  if (goVersion?.[1] !== undefined) {
    found.push({ ecosystem: "runtime", name: "go", version: goVersion[1], exact: false, file })
  }
  for (const match of text.matchAll(/^\s*(?:require\s+)?([\w.-]+\.[\w.-]+\/\S+)\s+(v\S+)/gm)) {
    if (match[1] === undefined || match[2] === undefined) continue
    found.push({ ecosystem: "go", name: match[1], version: match[2], exact: true, file })
  }
  return found
}

/** Base images: `FROM ubuntu:24.04` becomes the `os` dependency `ubuntu` at 24.04. */
function parseDockerfile(text: string, file: string): Dependency[] {
  const found: Dependency[] = []
  for (const match of text.matchAll(/^\s*FROM\s+(?:--\S+\s+)?([^\s:@]+)(?::([^\s@]+))?/gim)) {
    if (match[1] === undefined || match[1].toLowerCase() === "scratch") continue
    const name = match[1].split("/").pop() ?? match[1]
    found.push({ ecosystem: "image", name, version: match[2] ?? null, exact: false, file })
  }
  return found
}

/** Container images named in Kubernetes or Compose YAML: `image: nginx:1.27`. */
function parseYamlImages(text: string, file: string): Dependency[] {
  const found: Dependency[] = []
  for (const match of text.matchAll(/^\s*-?\s*image:\s*["']?([^\s"':@]+)(?::([^\s"'@]+))?/gm)) {
    if (match[1] === undefined) continue
    const name = match[1].split("/").pop() ?? match[1]
    found.push({ ecosystem: "image", name, version: match[2] ?? null, exact: false, file })
  }
  return found
}

function parseFile(path: string, file: string): Dependency[] | null {
  const name = basename(path)
  if (name === "package.json") return parsePackageJson(path, file)
  if (name === "package-lock.json") return parsePackageLock(path, file)
  const text = (): string => readFileSync(path, "utf8")
  if (name === "Cargo.toml") return parseCargoToml(text(), file)
  if (name === "Cargo.lock") return parseCargoLock(text(), file)
  if (/^requirements.*\.txt$/.test(name)) return parseRequirements(text(), file)
  if (name === "pyproject.toml") return parsePyproject(text(), file)
  if (name === "Gemfile") return parseGemfile(text(), file)
  if (name === "go.mod") return parseGoMod(text(), file)
  if (/^Dockerfile(\..+)?$/.test(name) || name.endsWith(".Dockerfile")) {
    return parseDockerfile(text(), file)
  }
  if (/\.ya?ml$/.test(name)) {
    const content = text()
    return /^\s*-?\s*image:/m.test(content) ? parseYamlImages(content, file) : null
  }
  return null
}

function walk(root: string): string[] {
  const files: string[] = []
  const pending = [root]
  while (pending.length > 0 && files.length < MAX_FILES) {
    const dir = pending.pop()
    if (dir === undefined) break
    for (const name of readdirSync(dir)) {
      const path = join(dir, name)
      let stats: ReturnType<typeof lstatSync>
      try {
        stats = lstatSync(path)
      } catch {
        continue
      }
      if (stats.isDirectory()) {
        if (!SKIP_DIRS.has(name) && !name.startsWith(".")) pending.push(path)
      } else if (stats.isFile() && stats.size < 5_000_000) {
        files.push(path)
        if (files.length === MAX_FILES) break
      }
    }
  }
  return files
}

/** An image or runtime dependency can match an entry in several catalog ecosystems. */
function findEntry(entries: Entry[], dependency: Dependency): Entry | undefined {
  const name = dependency.name.toLowerCase()
  const coordinate = `${dependency.ecosystem}/${name}`
  if (dependency.ecosystem === "image" || dependency.ecosystem === "runtime") {
    const aliases: Record<string, string> = { node: "nodejs", golang: "go", httpd: "apache-httpd" }
    const id = aliases[name] ?? name
    const versioned = dependency.version === null ? null : `${id}-${dependency.version}`
    return (
      entries.find((entry) => entry.kind !== "package" && entry.id === versioned) ??
      entries.find((entry) => entry.kind !== "package" && entry.id === id)
    )
  }
  return entries.find(
    (entry) => entry.ecosystem === dependency.ecosystem &&
      (entry.id.toLowerCase() === name || entry.registry?.toLowerCase() === coordinate ||
        entry.aliases?.some((alias) => alias.toLowerCase() === coordinate)),
  )
}

export function scan(root: string, entries: Entry[]): ScanReport {
  const files: string[] = []
  const all: Dependency[] = []
  for (const path of walk(root)) {
    const file = relative(root, path) || basename(path)
    const parsed = parseFile(path, file)
    if (parsed === null) continue
    files.push(file)
    all.push(...parsed)
  }
  // Prefer exact versions: when a lockfile and a manifest both name a package, keep the lockfile.
  const best = new Map<string, Dependency>()
  for (const dependency of all) {
    const key = `${dependency.ecosystem}:${dependency.name}:${dependency.version ?? ""}`
    const loose = `${dependency.ecosystem}:${dependency.name}`
    const current = best.get(loose)
    if (dependency.exact) best.set(key, dependency)
    else if (current === undefined) best.set(loose, dependency)
  }
  const exactNames = new Set(
    [...best.values()].filter((d) => d.exact).map((d) => `${d.ecosystem}:${d.name}`),
  )
  const chosen = [...best.entries()]
    .filter(([key, d]) => d.exact || !exactNames.has(key))
    .map(([, d]) => d)

  const findings: Finding[] = []
  const unlisted: Dependency[] = []
  for (const dependency of chosen) {
    const entry = findEntry(entries, dependency)
    if (entry === undefined) {
      unlisted.push(dependency)
      continue
    }
    const coordinate = `${dependency.ecosystem}/${dependency.name.toLowerCase()}`
    const version = dependency.version?.replace(/^v/, "")
    const releaseTag = dependency.ecosystem === "image" && version && /^\d+(?:\.\d+)*$/.test(version)
    const release = (dependency.exact || releaseTag) && version ? entry.versions?.find((item) =>
      item.version.replace(/^v/, "") === version && (!item.registry || item.registry.toLowerCase() === coordinate)) : undefined
    const assessed = release ? { ...entry, key_exchange: release.key_exchange, signatures: release.signatures } : entry
    const { keyExchange, signatures } = assessEntry(assessed)
    const historicalBranch = !release && entry.versions?.some(({ registry }) =>
      registry?.toLowerCase() === coordinate && registry !== entry.registry)
    const inherited = entry.dependency_assessment
    const sameVersion = dependency.exact && dependency.version !== null &&
      dependency.version.replace(/^v/, "") === entry.latest_known_version?.replace(/^v/, "")
    findings.push({
      dependency,
      entry,
      keyExchange: historicalBranch ? "needs-info" :
        statusAtVersion(assessed.key_exchange, dependency.version, keyExchange.status),
      signatures: historicalBranch ? "needs-info" :
        statusAtVersion(assessed.signatures, dependency.version, signatures.status),
      ...(inherited && { dependencies: sameVersion ? inherited.status : "needs-info" }),
    })
  }
  return { root, files: files.toSorted(), dependencies: chosen.length, findings, unlisted }
}
