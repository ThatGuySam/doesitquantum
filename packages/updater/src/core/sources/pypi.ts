import { isRecord } from "../../../../../scripts/schema"
import { dependency, sortedDependencies, sourceMetadata, type DependencySource } from "./metadata"
import { matchPackage, record, release, type ReleaseSource } from "./release"

const base = (name: string) => `https://pypi.org/pypi/${encodeURIComponent(name)}`

export const pypiLatest: ReleaseSource = (client, name) => client.get(
  `${base(name)}/json`,
  (body) => {
    const data = record(JSON.parse(body))
    const info = record(data.info)
    matchPackage("pypi", name, info.name)
    const upstream = isRecord(info.project_urls) ? Object.entries(info.project_urls).find(([label]) =>
      /^(?:source(?: code| repository)?|repository|github|gitlab|vcs)$/i.test(label))?.[1] : undefined
    const candidate = release(info.version, sourceMetadata(info.summary, info.keywords, upstream))
    if (candidate.skipped) return candidate
    if (!Array.isArray(data.urls)) throw new Error("Project metadata is missing its release files")
    if (!data.urls.some((file) => isRecord(file) && file.yanked === false)) {
      return { version: candidate.version, skipped: "yanked" }
    }
    return candidate
  },
  // Project JSON includes every historical wheel. Keep the larger ceiling
  // confined to this endpoint. Individual releases use the default limit.
  "application/json", undefined, 16_000_000,
)

const buildExtras = new Set(["build", "dev", "development", "doc", "docs", "documentation", "test", "tests", "testing"])
const comparison = new Set(["==", "!=", "===", ">=", "<=", "<", ">", "~=", "in", "not in"])

// Classify the marker without evaluating it against the updater's Python or operating system.
// AND requires just one build guard. Every OR branch needs its own. Unsupported syntax stays unphased.
function requiresBuildExtra(marker: string) {
  if (marker.length > 4096) return false
  const tokens = marker.match(/"[^"\\\r\n]*"|'[^'\\\r\n]*'|[a-zA-Z_][\w.]*|===|==|!=|>=|<=|~=|\S/g) ?? []
  let i = 0
  const operand = (value: string) => /^[a-zA-Z_]/.test(value) || (value.length >= 2 && /^['"]/.test(value))
  const build = (value: string) => /^['"]/.test(value) && buildExtras.has(value.slice(1, -1).toLowerCase())
  function expression(depth: number): boolean | undefined {
    if (depth > 32) return
    let guarded = false
    let all = true
    while (i < tokens.length) {
      if (tokens[i] === "(") {
        i++
        const nested = expression(depth + 1)
        if (nested === undefined || tokens[i++] !== ")") return
        guarded ||= nested
      } else {
        const left = tokens[i++]
        let op = tokens[i++]
        if (op === "not" && tokens[i++] === "in") op = "not in"
        const right = tokens[i++]
        if (!left || !right || !op || !comparison.has(op) || !operand(left) || !operand(right)) return
        guarded ||= op === "==" && ((left === "extra" && build(right)) || (right === "extra" && build(left)))
      }
      if (i === tokens.length || tokens[i] === ")") return all && guarded
      const join = tokens[i++]
      if (join === "or") {
        all &&= guarded
        guarded = false
      } else if (join !== "and") return
    }
  }
  return expression(0) === true && i === tokens.length
}

export const pypiDependencies: DependencySource = (client, name, version) => {
  const url = `${base(name)}/${encodeURIComponent(version)}/json`
  return client.get(url, (body) => {
    const info = record(record(JSON.parse(body)).info)
    matchPackage("pypi", name, info.name)
    if (info.version !== version) throw new Error("Metadata does not match the requested PyPI version")
    if (info.requires_dist === null) return []
    if (!Array.isArray(info.requires_dist)) throw new Error("Project is missing requires_dist metadata")
    return sortedDependencies(info.requires_dist.map((raw: unknown) => {
      const requirement = typeof raw === "string" ? /^([a-z\d][a-z\d._-]*)(.*)$/i.exec(raw.trim()) : null
      if (!requirement?.[1]) throw new Error("Unrecognized PyPI requirement")
      const constraint = requirement[2]?.trim() || "*"
      // A direct URL can itself contain semicolons. Its PEP 508 marker starts after whitespace.
      const direct = /^(?:\[[^\]]*\]\s*)?@/.test(constraint)
      const separator = direct ? constraint.search(/(?<=\s);/) : constraint.indexOf(";")
      const edge = dependency("pypi", requirement[1].replace(/[-_.]+/g, "-"), constraint, url, separator >= 0)
      if (separator >= 0 && requiresBuildExtra(constraint.slice(separator + 1))) edge.phase = "build"
      return edge
    }))
  })
}
