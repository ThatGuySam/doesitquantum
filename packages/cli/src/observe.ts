import { constants, closeSync, fstatSync, openSync, readSync } from "node:fs"

const MAX_FILE_BYTES = 4 * 1024 * 1024
const MAX_LINE_BYTES = 4096
const MAX_LINES = 4096
const REGISTRY = "iana-tls-parameters@2026-11-05"
const DISCLAIMER = "Unsigned observations summarize producer claims. The report does not independently verify them."

const fields = [
  "schema_version", "producer", "producer_version", "method", "openssl_version", "observed_at",
  "run_id", "pid", "connection_id", "leg", "registry", "trust_policy", "protocol",
  "group_id", "group_provenance", "group_source", "signature_scheme_id", "cipher_suite_id",
  "resumption", "outcome", "http_status",
]

const stages = {
  "connect-failed": { transport: "failed", handshake: "not-started", verification: "not-started", request: "not-started", resumption: "unknown" },
  "handshake-failed": { transport: "connected", handshake: "failed", verification: "unknown", request: "not-started", resumption: "unknown" },
  "trust-failed": { transport: "connected", handshake: "failed", verification: "trust-failed", request: "not-started", resumption: "unknown" },
  "hostname-failed": { transport: "connected", handshake: "failed", verification: "hostname-failed", request: "not-started", resumption: "unknown" },
  "unsupported-session": { transport: "connected", handshake: "unsupported", verification: "unknown", request: "not-started", resumption: "resumed" },
  "request-write-failed": { transport: "connected", handshake: "verified", verification: "passed", request: "write-failed", resumption: "fresh" },
  "response-status-unavailable": { transport: "connected", handshake: "verified", verification: "passed", request: "written-status-unavailable", resumption: "fresh" },
  "status-observed": { transport: "connected", handshake: "verified", verification: "passed", request: "status-observed", resumption: "fresh" },
} as const

type Outcome = keyof typeof stages

const groups = new Map<number, { name: string; kind: "classical" | "hybrid" }>([
  [29, { name: "x25519", kind: "classical" }],
  [4588, { name: "X25519MLKEM768", kind: "hybrid" }],
])
const signatures = new Map([
  [0x0403, "ecdsa_secp256r1_sha256"], [0x0503, "ecdsa_secp384r1_sha384"],
  [0x0603, "ecdsa_secp521r1_sha512"], [0x0804, "rsa_pss_rsae_sha256"],
  [0x0805, "rsa_pss_rsae_sha384"], [0x0806, "rsa_pss_rsae_sha512"],
  [0x0807, "ed25519"], [0x0808, "ed448"], [0x0809, "rsa_pss_pss_sha256"],
  [0x080a, "rsa_pss_pss_sha384"], [0x080b, "rsa_pss_pss_sha512"],
])
const ciphers = new Map([
  [0x1301, "TLS_AES_128_GCM_SHA256"], [0x1302, "TLS_AES_256_GCM_SHA384"],
  [0x1303, "TLS_CHACHA20_POLY1305_SHA256"], [0x1304, "TLS_AES_128_CCM_SHA256"],
  [0x1305, "TLS_AES_128_CCM_8_SHA256"],
])

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

function isOutcome(value: unknown): value is Outcome {
  return typeof value === "string" && Object.hasOwn(stages, value)
}

function isInteger(value: unknown, min: number, max: number): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= min && value <= max
}

function isId(value: unknown): value is number | null {
  return value === null || isInteger(value, 1, 65535)
}

function isRunId(value: unknown): value is string {
  return typeof value === "string" && value.length === 32 && /^[a-f0-9]{32}$/.test(value)
}

function isTimestamp(value: unknown): value is string {
  if (typeof value !== "string" || value.length !== 20 ||
    !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(value)) return false
  const time = new Date(value)
  return Number.isFinite(time.getTime()) && time.toISOString().replace(".000Z", "Z") === value
}

function isSupportedOpenSsl(value: unknown): value is string {
  if (typeof value !== "string") return false
  const version = /^(\d{1,4})\.(\d{1,4})\.\d{1,4}$/.exec(value)
  if (!version || version[0] !== value) return false
  const major = Number(version[1])
  const minor = Number(version[2])
  return major > 3 || (major === 3 && minor >= 5)
}

// JSON.parse keeps the last value for a repeated key. Scan the validated JSON
// text to reject repeats and retain all attributable run IDs for quarantine.
function inspectKeys(line: string) {
  const keys = new Set<string>()
  const runIds = new Set<string>()
  let repeated = false
  for (const token of line.matchAll(/("(?:[^"\\]|\\.)*")[\x20\t\r\n]*(:)?/g)) {
    if (token[2] === undefined) continue
    const key: string = JSON.parse(token[1])
    if (keys.has(key)) repeated = true
    keys.add(key)
    if (key !== "run_id") continue
    const encoded = /^[\x20\t\r\n]*("(?:[^"\\]|\\.)*")/.exec(
      line.slice(token.index + token[0].length),
    )?.[1]
    if (encoded !== undefined) {
      const id: unknown = JSON.parse(encoded)
      if (isRunId(id)) runIds.add(id)
    }
  }
  return { repeated, runIds }
}

function parseObservation(value: unknown) {
  if (!isObject(value) || Object.keys(value).length !== fields.length ||
    !fields.every((field) => Object.hasOwn(value, field))) return
  const {
    schema_version, producer, producer_version, method, openssl_version, observed_at,
    run_id, pid, connection_id, leg, registry, trust_policy, protocol,
    group_id, group_provenance, group_source, signature_scheme_id, cipher_suite_id,
    resumption, outcome, http_status,
  } = value

  if (schema_version !== 1 || producer !== "diq-openssl-https" || producer_version !== 1 ||
    method !== "openssl-public-api" || leg !== "outbound" || connection_id !== 1 ||
    registry !== REGISTRY || trust_policy !== "explicit-ca-file-and-dns-san" ||
    !isSupportedOpenSsl(openssl_version) || !isTimestamp(observed_at) || !isRunId(run_id) ||
    !isInteger(pid, 1, 2147483647) || !isOutcome(outcome) || !isId(group_id) ||
    !isId(signature_scheme_id) || !isId(cipher_suite_id)) return

  const stage = stages[outcome]
  if (resumption !== stage.resumption) return
  const verified = stage.handshake === "verified"
  const verificationFailed = outcome === "trust-failed" || outcome === "hostname-failed"
  if (verified || verificationFailed || outcome === "unsupported-session") {
    if (protocol !== "TLSv1.3") return
  } else if (protocol !== null) return

  if (group_id === null) {
    if (group_provenance !== "unknown" || group_source !== null) return
  } else {
    if (group_provenance !== "current") return
    if (verified) {
      if (group_source !== "openssl-completed-handshake") return
    } else if (!verificationFailed || group_source !== "openssl-verify-callback") return
  }
  if (!verified && (signature_scheme_id !== null || cipher_suite_id !== null)) return
  if (http_status !== null && !isInteger(http_status, 200, 599)) return
  if ((outcome === "status-observed") !== (http_status !== null)) return

  const group = group_id === null ? undefined : groups.get(group_id)
  return {
    schema_version, producer, producer_version, method, openssl_version, observed_at,
    run_id, pid, connection_id, leg, registry, trust_policy, protocol,
    group_id, group_provenance, group_source, signature_scheme_id, cipher_suite_id,
    outcome, http_status,
    ...stage,
    group: group ?? { name: null, kind: "unknown" as const },
    signature_scheme: signature_scheme_id === null ? null : signatures.get(signature_scheme_id) ?? null,
    cipher_suite: cipher_suite_id === null ? null : ciphers.get(cipher_suite_id) ?? null,
  }
}

type Observation = NonNullable<ReturnType<typeof parseObservation>>

function readLocalFile(path: string): Buffer {
  // Opening nonblocking lets us reject a FIFO without waiting for a writer.
  const fd = openSync(path, constants.O_RDONLY | constants.O_NONBLOCK)
  try {
    const info = fstatSync(fd)
    if (!info.isFile()) throw new Error("Observation input must be a regular file.")
    if (info.size > MAX_FILE_BYTES) throw new Error("Observation input exceeds 4 MiB.")

    const bytes = Buffer.alloc(MAX_FILE_BYTES + 1)
    let offset = 0
    while (offset < bytes.length) {
      const count = readSync(fd, bytes, offset, bytes.length - offset, null)
      if (count === 0) break
      offset += count
    }
    if (offset > MAX_FILE_BYTES) throw new Error("Observation input exceeds 4 MiB.")
    return bytes.subarray(0, offset)
  } finally {
    closeSync(fd)
  }
}

function summarize(bytes: Buffer) {
  const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true })
  const runs = new Map<string, { line: number; record: Observation; canonical: string }>()
  const quarantined = new Set<string>()
  const issues: { line: number; reason: string }[] = []
  let duplicates = 0
  let start = 0
  let line = 0

  while (start < bytes.length) {
    const end = bytes.indexOf(10, start)
    line += 1
    if (line > MAX_LINES) throw new Error("Observation input exceeds 4096 lines.")
    if (end < 0 || end - start > MAX_LINE_BYTES) {
      issues.push({ line, reason: end < 0 ? "unterminated-line" : "line-too-long" })
      if (end < 0) break
      start = end + 1
      continue
    }
    let input: string
    let value: unknown
    try {
      input = decoder.decode(bytes.subarray(start, end))
      value = JSON.parse(input)
    } catch {
      issues.push({ line, reason: "invalid-json-or-utf8" })
      start = end + 1
      continue
    }
    start = end + 1

    const { repeated, runIds } = inspectKeys(input)
    const record = repeated ? undefined : parseObservation(value)
    if (!record) {
      issues.push({ line, reason: "invalid-or-unsupported-observation" })
      for (const runId of runIds) quarantined.add(runId)
      continue
    }

    const canonical = JSON.stringify(record)
    const previous = runs.get(record.run_id)
    if (!previous) runs.set(record.run_id, { line, record, canonical })
    else if (previous.canonical === canonical) duplicates += 1
    else {
      quarantined.add(record.run_id)
      issues.push({ line, reason: "conflicting-run" })
    }
  }

  const observations = [...runs.values()]
    .filter(({ record }) => !quarantined.has(record.run_id))
    .map(({ line, record }) => ({ line, ...record }))
  return {
    report_version: 1,
    evidence: "unsigned-producer-claims",
    note: DISCLAIMER,
    summary: {
      input_lines: line,
      observations: observations.length,
      duplicate_lines: duplicates,
      quarantined_runs: quarantined.size,
      issue_lines: issues.length,
      verified_handshakes: observations.filter((record) => record.handshake === "verified").length,
      http_statuses_observed: observations.filter((record) => record.request === "status-observed").length,
      verified_classical_groups: observations.filter((record) =>
        record.handshake === "verified" && record.group.kind === "classical").length,
      verified_hybrid_groups: observations.filter((record) =>
        record.handshake === "verified" && record.group.kind === "hybrid").length,
      preverification_group_selections: observations.filter((record) =>
        record.group_source === "openssl-verify-callback").length,
      unknown_group_types: observations.filter((record) => record.group.kind === "unknown").length,
    },
    issues,
    observations,
  }
}

function describeId(id: number | null, name: string | null): string {
  return id === null ? "unknown" : name === null ? `unknown IANA ID ${id}` : `${name} (IANA ${id})`
}

export function runObserve(args: string[]): number {
  const targets = args.filter((arg) => arg !== "--json")
  if (targets.length !== 1 || targets[0].startsWith("-") || args.length > 2) {
    throw new Error("Usage: doesitquantum observe <file.jsonl> [--json]")
  }
  const report = summarize(readLocalFile(targets[0]))
  const { summary } = report
  if (args.includes("--json")) {
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`)
  } else {
    const lines = [
      DISCLAIMER,
      `${summary.observations} observations, ${summary.verified_handshakes} claimed verified handshakes, ${summary.http_statuses_observed} HTTP statuses observed.`,
      `Verified groups in the claims include ${summary.verified_classical_groups} classical and ${summary.verified_hybrid_groups} hybrid. ${summary.preverification_group_selections} groups selected before failed verification, ${summary.unknown_group_types} unknown group types.`,
      `${summary.input_lines} input lines, ${summary.duplicate_lines} duplicates, ${summary.quarantined_runs} quarantined runs, ${summary.issue_lines} lines with issues.`,
    ]
    for (const record of report.observations) {
      const group = describeId(record.group_id, record.group.name)
      const source = record.group_source === "openssl-verify-callback" ? ", seen before failed verification" : ""
      const status = record.http_status === null ? "" : ` · HTTP ${record.http_status}`
      lines.push(`  Line ${record.line} · ${record.run_id} / pid ${record.pid} / connection ${record.connection_id} · ${record.outcome}${status}`)
      lines.push(`    ${record.protocol ?? "protocol unknown"} · group ${group} (${record.group_provenance}${source}) · signature ${describeId(record.signature_scheme_id, record.signature_scheme)} · cipher ${describeId(record.cipher_suite_id, record.cipher_suite)}`)
    }
    for (const issue of report.issues) lines.push(`  Line ${issue.line} · ${issue.reason}`)
    process.stdout.write(`${lines.join("\n")}\n`)
  }
  return summary.issue_lines > 0 ? 2 : 0
}
