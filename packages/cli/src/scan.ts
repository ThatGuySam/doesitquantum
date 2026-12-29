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
  const required: Dependency[] = []
  const excluded = new Set<string>()
  const replacements = new Map<string, Dependency | null>()
  const modulePath = /^[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+(?:\/[\w.~-]+)*$/
  const pin = /^v\d+\.\d+\.\d+(?:-[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*)?(?:\+incompatible)?$/
  // Go quoted tokens may encode a path character as a byte or Unicode escape.
  const escapes = /\\(x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4}|U[0-9a-fA-F]{8}|[0-7]{3})/g
  function unquote(word: string): string {
    if (!word.startsWith('"') || !word.endsWith('"')) return word
    return word.slice(1, -1).replace(escapes, (raw, code: string) => {
      const value = /^[0-7]/.test(code)
        ? Number.parseInt(code, 8)
        : Number.parseInt(code.slice(1), 16)
      return value < 128 ? String.fromCharCode(value) : raw
    })
  }

  let block: string | undefined
  for (const raw of text.split("\n")) {
    // A module path or version cannot contain spaces or //. Local destinations stay opaque.
    const line = raw.split("//", 1)[0]?.trim()
    if (!line) continue
    if (line === ")") {
      block = undefined
      continue
    }
    const start = !block && /^(\w+)\s*\($/.exec(line)
    if (start) {
      block = start[1]
      continue
    }
    const words = line.split(/\s+/, 7)
    const directive = block ?? words.shift()
    const fields = words.map(unquote)
    const [name, version] = fields
    if (!name) continue
    if (
      directive === "go" &&
      fields.length === 1 &&
      /^\d+\.\d+(?:\.\d+|(?:rc|beta)\d+)?$/.test(name)
    ) {
      found.push({ ecosystem: "runtime", name: "go", version: name, exact: false, file })
      continue
    }
    if (!modulePath.test(name)) continue
    if (directive === "replace") {
      const arrow = fields.indexOf("=>")
      if (arrow !== 1 && arrow !== 2) continue
      const key = arrow === 1 ? name : `${name}@${version}`
      const target = fields[arrow + 1]
      const next = fields[arrow + 2]
      const replacement =
        fields.length === arrow + 3 && target && modulePath.test(target) && next && pin.test(next)
          ? { ecosystem: "go", name: target, version: next, exact: true, file }
          : null
      const previous = replacements.get(key)
      const conflict =
        previous !== undefined &&
        (previous?.name !== replacement?.name || previous?.version !== replacement?.version)
      replacements.set(key, conflict ? null : replacement)
    } else if (fields.length === 2 && version) {
      if (directive === "exclude") excluded.add(`${name}@${version}`)
      if (directive === "require") {
        required.push({ ecosystem: "go", name, version, exact: pin.test(version), file })
      }
    }
  }

  // Apply one replacement per requirement. An exact local override also masks a wildcard.
  for (const dep of required) {
    const key = `${dep.name}@${dep.version}`
    const replacement = replacements.get(replacements.has(key) ? key : dep.name)
    if (!dep.exact || excluded.has(key) || replacement === null) {
      found.push({ ...dep, version: null, exact: false })
    } else {
      found.push(replacement ?? dep)
    }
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

/** A registry may occur only in release history, even without a former product route. */
export function goRegistries(entry: Entry): string[] {
  if (entry.ecosystem !== "go") return []
  return [entry.registry, ...(entry.versions ?? []).map(row => row.registry)]
    .filter((path): path is string => !!path)
}

/** An image or runtime dependency can match an entry in several catalog ecosystems. */
function findEntry(entries: Entry[], dependency: Dependency): Entry | undefined {
  const name = dependency.ecosystem === "go" ? dependency.name : dependency.name.toLowerCase()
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
  if (dependency.ecosystem === "go") {
    const owners = entries.filter((entry) => entry.ecosystem === "go" &&
      [`go/${entry.id}`, ...entry.aliases ?? [], ...goRegistries(entry)].includes(coordinate))
    return owners.length === 1 ? owners[0] : undefined
  }
  return entries.find(
    (entry) => entry.ecosystem === dependency.ecosystem &&
      (entry.id.toLowerCase() === name || entry.registry?.toLowerCase() === coordinate ||
        entry.aliases?.some((alias) => alias.toLowerCase() === coordinate)),
  )
}

/** A historical Go pin has its own evidence. The current supplier graph only applies to the current pin. */
function archivedGoPin(entry: Entry, dependency: Dependency, coordinate: string): Finding | undefined {
  if (entry.ecosystem !== "go" || !entry.versions) return
  const current = entry.registry ?? `go/${entry.id}`
  const branch = entry.versions.filter(row => row.registry === coordinate || (!row.registry && coordinate === current))
  if (!branch.length) return
  const version = dependency.exact ? dependency.version?.replace(/^v/, "") : undefined
  const matches = branch.filter(row => row.version.replace(/^v/, "") === version)
  if (coordinate === current && (!matches.length || version === entry.latest_known_version?.replace(/^v/, ""))) return
  const release = matches.length === 1 ? matches[0] : undefined
  const unknown = { status: "unknown" as const, algorithm: null, since_version: null, note: "", sources: [] }
  const applicability = release?.applicability ?? {
    value: "applicable" as const, reason_code: "unreviewed" as const, reason: "This release needs a separate review.",
  }
  // Keep product identity, but never describe a different release as the result in text or JSON.
  const snapshot: Entry = {
    ...entry, registry: release?.registry ?? coordinate, versions: release ? [release] : undefined,
    uses_public_key_crypto: applicability.value === "not-applicable" ? "no" :
      applicability.reason_code === "dependency" ? "indirect" : entry.uses_public_key_crypto,
    confidence: release ? entry.confidence : "unverified",
    dependency_assessment: undefined, scopes: release?.scopes, scope_sources: release?.scope_sources,
    headline_scope: release?.headline_scope, statements: release?.statements, statement_hosts: release?.statement_hosts,
    docs_url: release?.docs_url, docs_title: undefined, console_url: release?.console_url,
    summary: release?.summary ?? "No matching release evidence for this Go module.",
    applicability, dependencies: release?.dependencies,
    key_exchange: release?.key_exchange ?? unknown, signatures: release?.signatures ?? unknown,
    // A release note identifies one pin, not the latest available version on that branch.
    latest_known_version: null, latest_known_version_source: null, latest_known_version_checked: null,
  }
  const { keyExchange, signatures } = assessEntry(snapshot)
  const inherited = applicability.value === "applicable" && applicability.reason_code !== "direct" &&
    keyExchange.status === "not-applicable" && signatures.status === "not-applicable"
  return {
    dependency, entry: snapshot,
    keyExchange: release ? statusAtVersion(snapshot.key_exchange, dependency.version, keyExchange.status) : "needs-info",
    signatures: release ? statusAtVersion(snapshot.signatures, dependency.version, signatures.status) : "needs-info",
    ...(inherited && { dependencies: "needs-info" as const }),
  }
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
    // A local or unresolved Go requirement is independent of exact pins in sibling manifests.
    if (dependency.ecosystem === "go" && !dependency.exact) {
      best.set(`${key}:${dependency.file}`, dependency)
    } else if (dependency.exact) best.set(key, dependency)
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
    // An unresolved Go module must not borrow evidence from a published release.
    const entry =
      dependency.ecosystem === "go" && !dependency.exact
        ? undefined
        : findEntry(entries, dependency)
    if (entry === undefined) {
      unlisted.push(dependency)
      continue
    }
    const coordinate = dependency.ecosystem === "go" ? `go/${dependency.name}` :
      `${dependency.ecosystem}/${dependency.name.toLowerCase()}`
    const archived = archivedGoPin(entry, dependency, coordinate)
    if (archived) {
      findings.push(archived)
      continue
    }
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
