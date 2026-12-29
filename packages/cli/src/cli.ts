#!/usr/bin/env -S bun --no-install
import { spawnSync } from "node:child_process"
import { isIP } from "node:net"
import { resolve } from "node:path"
import { as_of, publicEntry } from "../../../scripts/as-of"
import { dependencyIndex, dependencySummary } from "../../../scripts/dependencies"
import { entryKey } from "../../../scripts/entry-text"
import { activeFlagForEntry, reviewInference, type OpenFlagIndex } from "../../../scripts/flags"
import { dependencyPhase, NETWORK_PHASE_LABEL, NETWORK_PHASES } from "../../../scripts/product"
import { loadEntries } from "./data"
import { runObserve } from "./observe"
import { probeSsh } from "./probe-ssh"
import { probeTls } from "./probe-tls"
import { type Finding, goRegistries, scan } from "./scan"
import type { Entry, Status } from "./types"
import { assessEntry, FULLY_LABEL, STATUS_LABEL, statusAtVersion, VERDICT_LABEL, verdict } from "./verdict"

const HELP = `Does It Quantum CLI

Usage:
  doesitquantum scan [dir]          Check a project's manifests against the catalog
  doesitquantum host <name[:port]>  Ask a TLS server you run whether it supports hybrid ML-KEM
  doesitquantum ssh <name[:port]>   Read what an SSH server you run offers, without logging in
  doesitquantum local               Check the OpenSSH, OpenSSL and runtimes installed on this machine
  doesitquantum observe <file.jsonl>  Summarize local HTTPS client observations
  doesitquantum show <id>           Show evidence. Use ecosystem/id for a shared name
  doesitquantum list [status]       List entries (yes, fully, setup, no, needs-info, unknown, not-applicable)
  doesitquantum validate            Check the Markdown catalog

Options:
  --json                       Machine-readable output
  --fail-on-not-pq             scan: exit 1 when something is not post-quantum

Only point "host" and "ssh" at systems you own or are allowed to test.
A hybrid key exchange protects against recording traffic now and decrypting it later.
Certificates and SSH host keys have separate signature algorithms.`

const MARK: Record<Status, string> = {
  "pq-default": "yes",
  "pq-opt-in": "setup",
  "not-pq": "NO",
  "needs-info": "needs info",
  "not-applicable": "n/a",
  unknown: "?",
}

function splitHost(target: string, fallbackPort: number): { host: string; port: number } {
  const match = /^(?:\[([^\]]+)\]|([^:]+))(?::(\d+))?$/.exec(target)
  const host = isIP(target) === 6 ? target : match?.[1] ?? match?.[2] ?? ""
  const port = match?.[3] === undefined ? fallbackPort : Number(match[3])
  const dnsName = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)*[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.?$/i
  if ((!isIP(host) && !dnsName.test(host)) || port < 1 || port > 65535) {
    throw new Error("Enter a hostname or IP address, optionally with a port. Use brackets around IPv6 with a port.")
  }
  return { host, port }
}

export function describe(raw: Entry, byKey: ReadonlyMap<string, Entry>, flags?: OpenFlagIndex): string {
  const openFlags = (flags?.get(entryKey(raw)) ?? []).filter((flag) => activeFlagForEntry(flag, raw))
  const entry = flags ? reviewInference(raw, openFlags) : raw
  const algorithmEntry = entry.kind === "algorithm"
  const { status, fullyPostQuantum, keyExchange, signatures } = assessEntry(entry, algorithmEntry ? "the standards body" : undefined)
  const basis = entry.dependency_assessment ? "dependencies" :
    entry.schema_version === 3 && keyExchange.status === "not-applicable" &&
      signatures.status !== "not-applicable" ? "signatures" : "key exchange"
  const lines = [`${entry.name}: ${algorithmEntry ? entry.summary : `${VERDICT_LABEL[status]} (${basis})`}`]
  if (entry.description) lines.push(`  ${entry.description}`)
  if (entry.schema_version === 3 && !algorithmEntry) lines.push(`  As of ${as_of(entry).version ?? "unknown"}`)
  if (!algorithmEntry) lines.push(`  ${entry.summary}`)
  if (entry.applicability?.value === "not-applicable") lines.push(`  ${entry.applicability.reason}`)
  lines.push(`  ${dependencySummary(entry, byKey).text}`)
  for (const { kind, severity, opened, summary } of openFlags) {
    lines.push(`  ⚑ ${severity} · ${kind} · ${opened} — ${summary}`)
  }
  const phase = entry.applicability?.value === "applicable" ? entry.applicability.phase : undefined
  const edges = entry.dependencies ?? []
  if (entry.dependency_assessment || phase || edges.length) {
    const assessment = entry.dependency_assessment
    lines.push(assessment ? `  Dependencies: ${assessment.note}` : "  Dependencies")
    if (phase) lines.push(`    Network phase: ${NETWORK_PHASE_LABEL[phase]}. ${entry.applicability?.reason}`)
    for (const kind of [...NETWORK_PHASES, undefined]) {
      const group = edges.filter((edge) => dependencyPhase(edge) === kind)
      if (!group.length) continue
      lines.push(`    ${kind ? NETWORK_PHASE_LABEL[kind] : "Phase unreviewed"}`)
      for (const { target, constraint, source, relationship, scope } of group) {
        const context = relationship ? ` · ${relationship}${scope && scope !== constraint ? ` · ${scope}` : ""}` : ""
        lines.push(`      - ${target} ${constraint}${context} · ${source}`)
      }
    }
    for (const item of assessment?.waiting_on ?? []) lines.push(`    - ${item.target} ${item.constraint} (${item.status}) · ${item.url}`)
  }
  if (fullyPostQuantum && !algorithmEntry) lines.push(`  ${FULLY_LABEL}`)
  for (const [label, capability, assessment] of [
    ["Key exchange", entry.key_exchange, keyExchange],
    ["Signatures", entry.signatures, signatures],
  ] as const) {
    if (algorithmEntry && assessment.status === "not-applicable") continue
    const since = capability.since_version === null ? "" : ` since ${capability.since_version}`
    const algorithm = capability.algorithm === null ? "" : ` (${capability.algorithm})`
    lines.push(`  ${label}: ${STATUS_LABEL[assessment.status]}${since}${algorithm}. ${assessment.evidence}.`)
    if (capability.note !== "") lines.push(`    ${capability.note}`)
    for (const source of capability.sources) lines.push(`    - ${source.title}: ${source.url}`)
  }
  lines.push(`  Evidence: ${entry.confidence}, last verified ${entry.last_verified}`)
  return lines.join("\n")
}

function findingLine(finding: Finding): string {
  const { dependency, entry } = finding
  const version = dependency.version === null ? "" : ` ${dependency.version}`
  const range = dependency.exact || dependency.version === null ? "" : " (range)"
  const head = `${dependency.name}${version}${range}`.padEnd(34)
  const { keyExchange, signatures } = assessEntry(entry)
  const kex = `key exchange: ${MARK[finding.keyExchange]}`.padEnd(22)
  const inherited = finding.dependencies ? ` dependencies: ${MARK[finding.dependencies]}` : ""
  return `  ${head} ${kex} signatures: ${MARK[finding.signatures]}${inherited}   ${entry.summary} (${keyExchange.evidence}. ${signatures.evidence}.)`
}

function runScan(dir: string, entries: Entry[], json: boolean, failOnNotPq: boolean): number {
  const report = scan(resolve(dir), entries)
  const matters = report.findings.filter(({ entry }) =>
    entry.applicability ? entry.applicability.value === "applicable" : entry.uses_public_key_crypto !== "no")
  const notPq = matters.filter((f) => f.keyExchange === "not-pq" || f.signatures === "not-pq" || f.dependencies === "not-pq")
  if (json) {
    console.log(JSON.stringify(report, null, 2))
    return failOnNotPq && notPq.length > 0 ? 1 : 0
  }
  console.log(`Scanned ${report.files.length} files, ${report.dependencies} dependencies.\n`)
  const groups: [string, Finding[]][] = [
    ["Not post-quantum", notPq],
    [
      "Needs setup",
      matters.filter(
        (f) =>
          !notPq.includes(f) && (f.keyExchange === "pq-opt-in" || f.signatures === "pq-opt-in" || f.dependencies === "pq-opt-in"),
      ),
    ],
  ]
  const shown = new Set(groups.flatMap(([, list]) => list))
  const remaining = matters.filter((f) => !shown.has(f))
  const needsInfo = remaining.filter((f) => f.keyExchange === "needs-info" || f.signatures === "needs-info" || f.dependencies === "needs-info")
  groups.push(["Needs more info", needsInfo])
  groups.push(["Post-quantum by default, or unknown", remaining.filter((f) => !needsInfo.includes(f))])
  for (const [title, list] of groups) {
    if (list.length === 0) continue
    console.log(`${title}:`)
    for (const finding of list) console.log(findingLine(finding))
    console.log("")
  }
  const quiet = report.findings.length - matters.length
  console.log(`${quiet} listed dependencies are outside the network and public-key scope.`)
  console.log(
    `${report.unlisted.length} dependencies are unlisted and their status is unknown.`,
  )
  console.log("\nA manifest identifies your dependencies.")
  console.log('Use "doesitquantum host" and "doesitquantum ssh" on servers you run to see that.')
  return failOnNotPq && notPq.length > 0 ? 1 : 0
}

async function runHost(target: string, json: boolean): Promise<number> {
  const { host, port } = splitHost(target, 443)
  const outcome = await probeTls(host, port)
  if (json) {
    console.log(JSON.stringify({ host, port, ...outcome }))
  } else if (outcome.result === "hybrid") {
    console.log(`${host}:${port} supports hybrid post-quantum key exchange (${outcome.group}).`)
    console.log("This probe stops before certificate authentication.")
  } else if (outcome.result === "no-hybrid") {
    console.log(`${host}:${port} did not accept a hybrid post-quantum key exchange.`)
    console.log(`  ${outcome.detail}`)
    console.log("  One probe from one place. A CDN can answer differently by location.")
  } else {
    console.log(`${host}:${port} could not be checked: ${outcome.detail}`)
  }
  return outcome.result === "error" ? 2 : 0
}

async function runSsh(target: string, json: boolean): Promise<number> {
  const { host, port } = splitHost(target, 22)
  const outcome = await probeSsh(host, port)
  if (json) {
    console.log(JSON.stringify({ host, port, ...outcome }))
    return outcome.result === "error" ? 2 : 0
  }
  if (outcome.result === "error") {
    console.log(`${host}:${port} could not be checked: ${outcome.detail}`)
    return 2
  }
  console.log(`${host}:${port} (${outcome.banner})`)
  console.log(
    outcome.pqKex.length > 0
      ? `  Key exchange: offers post-quantum (${outcome.pqKex.join(", ")})`
      : "  Key exchange: NO post-quantum algorithm offered",
  )
  console.log(
    outcome.pqHostKeys.length > 0
      ? `  Host keys: offers post-quantum (${outcome.pqHostKeys.join(", ")})`
      : `  Host keys: classical only (${outcome.hostKeys.join(", ")})`,
  )
  console.log("  This is what the server offers. Run ssh -v to see what your client negotiates.")
  return 0
}

/** Version commands for tools the catalog knows. Each prints a version somewhere in its output. */
const LOCAL_TOOLS: [key: string, command: string, args: string[]][] = [
  ["tool/openssh-client", "ssh", ["-V"]],
  ["tool/openssl", "openssl", ["version"]],
  ["runtime/nodejs", "node", ["--version"]],
  ["runtime/go", "go", ["version"]],
  ["tool/age", "age", ["--version"]],
  ["server/caddy", "caddy", ["version"]],
  ["runtime/java", "java", ["-version"]],
]

function runLocal(entries: Entry[], json: boolean): number {
  const rows: { id: string; version: string; keyExchange: Status; signatures: Status }[] = []
  for (const [key, command, args] of LOCAL_TOOLS) {
    const entry = entries.find((candidate) => `${candidate.ecosystem}/${candidate.id}` === key)
    if (entry === undefined) continue
    const run = spawnSync(command, args, {
      encoding: "utf8",
      timeout: 5000,
      // Go can otherwise download a toolchain selected by the current module.
      env: { ...process.env, GOTOOLCHAIN: "local" },
    })
    if (run.status !== 0) continue
    const version = /\d+(?:\.\d+)+/.exec(`${run.stdout}${run.stderr}`)?.[0]
    if (version === undefined) continue
    const { keyExchange, signatures } = assessEntry(entry)
    rows.push({
      id: entry.id,
      version,
      keyExchange: statusAtVersion(entry.key_exchange, version, keyExchange.status),
      signatures: statusAtVersion(entry.signatures, version, signatures.status),
    })
  }
  if (json) {
    console.log(JSON.stringify(rows, null, 2))
    return 0
  }
  console.log("Installed tools the catalog knows:\n")
  for (const row of rows) {
    const head = `${row.id} ${row.version}`.padEnd(24)
    console.log(
      `  ${head} key exchange: ${MARK[row.keyExchange].padEnd(6)} signatures: ${MARK[row.signatures]}`,
    )
  }
  if (rows.some((row) => row.id === "openssh-client" && row.signatures === "pq-opt-in")) {
    console.log(
      "\nHybrid OpenSSH host authentication needs a compatible server signing key. " +
      "The server may already have one. Client preferences also affect which key is used.",
    )
  }
  return 0
}

/** Resolve an exact catalog identity. Never pick a verdict by sort order. */
export function lookupEntry(entries: Entry[], input: string): Entry | undefined {
  const target = input.trim().toLowerCase()
  if (!target) return undefined
  const routes = (entry: Entry) => [...entry.aliases ?? [], ...goRegistries(entry)]
  const qualified = entries.filter(entry =>
    [entryKey(entry), ...routes(entry)].some(route => route.toLowerCase() === target))
  const matches = qualified.length ? qualified : entries.filter(entry =>
    entry.id.toLowerCase() === target || entry.name.toLowerCase() === target ||
    routes(entry).some(alias => alias.slice(alias.indexOf("/") + 1).toLowerCase() === target))
  if (matches.length > 1) {
    throw new Error(`Ambiguous entry "${input}". Use one of: ${matches.map(entryKey).sort().join(", ")}.`)
  }
  const entry = matches[0]
  if (entry?.ecosystem === "go") {
    const current = entry.registry ?? entryKey(entry)
    const coordinate = qualified.length ? target : `go/${target}`
    const history = entry.versions?.filter(row => row.registry?.toLowerCase() === coordinate)
    if (history?.length && coordinate !== current.toLowerCase()) {
      throw new Error(`"${input}" has archived Go releases (${history.map(row => row.version).join(", ")}). ` +
        `Use scan with a pinned go.mod or show ${current} for the current module.`)
    }
  }
  return entry
}

async function main(argv: string[]): Promise<number> {
  const flags = new Set(argv.filter((arg) => arg.startsWith("--")))
  const [command, target] = argv.filter((arg) => !arg.startsWith("--"))
  const json = flags.has("--json")
  if (command === undefined || command === "help" || flags.has("--help")) {
    console.log(HELP)
    return 0
  }
  if (command === "observe") {
    return runObserve(argv.filter((_, index) => index !== argv.indexOf(command)))
  }
  if (command === "host" || command === "ssh" || command === "show") {
    if (target === undefined) throw new Error(`"${command}" needs a target. Run doesitquantum help.`)
  } else if (!["validate", "scan", "local", "list"].includes(command)) {
    throw new Error(`Unknown command "${command}". Run doesitquantum help.`)
  }
  if (command === "host" && target !== undefined) return runHost(target, json)
  if (command === "ssh" && target !== undefined) return runSsh(target, json)
  const { entries, problems, warnings, flags: catalogFlags } = await loadEntries()
  if (command === "validate") {
    for (const warning of warnings) console.error(`Warning: ${warning}`)
    for (const problem of problems) console.error(problem)
    console.log(`${entries.length} valid entries, ${problems.length} problems.`)
    return problems.length > 0 ? 1 : 0
  }
  if (problems.length > 0) throw new Error(problems.join("\n"))
  if (command === "scan")
    return runScan(target ?? ".", entries, json, flags.has("--fail-on-not-pq"))
  if (command === "local") return runLocal(entries, json)
  if (command === "list") {
    const wanted = entries.filter((entry) => target === "fully" ? assessEntry(entry).fullyPostQuantum : target === undefined || verdict(entry) === target)
    wanted.sort((a, b) =>
      Number(a.applicability?.value === "not-applicable") - Number(b.applicability?.value === "not-applicable") ||
      (b.status_changed ?? "").localeCompare(a.status_changed ?? "") ||
      a.name.localeCompare(b.name))
    if (json) {
      const byKey = dependencyIndex(entries)
      console.log(JSON.stringify(wanted.map((entry) => publicEntry(entry, byKey, catalogFlags)), null, 2))
    }
    else
      for (const entry of wanted)
        console.log(entry.kind === "algorithm"
          ? `${entry.name} · ${entry.summary}`
          : `${VERDICT_LABEL[verdict(entry)].padEnd(15)} ${entry.name}`)
    return 0
  }
  const entry = lookupEntry(entries, target ?? "")
  if (entry === undefined) {
    throw new Error(`No entry "${target}". Unlisted means unknown.`)
  }
  const byKey = dependencyIndex(entries)
  console.log(json ? JSON.stringify(publicEntry(entry, byKey, catalogFlags), null, 2) : describe(entry, byKey, catalogFlags))
  return 0
}

if (import.meta.main) {
  try {
    process.exitCode = await main(process.argv.slice(2))
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error))
    process.exitCode = 2
  }
}
