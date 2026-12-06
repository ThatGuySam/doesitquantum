import { expect, test } from "bun:test"
import { spawnSync } from "node:child_process"
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

const cli = join(import.meta.dir, "../src/cli.ts")
const sample = readFileSync(join(import.meta.dir, "fixtures/observation.jsonl"), "utf8")
const original = JSON.parse(sample)

function invoke(args: string[]) {
  const run = spawnSync(process.execPath, [cli, "observe", ...args], { encoding: "utf8", timeout: 5000 })
  if (run.error) throw run.error
  return run
}

function observe(contents: string | Uint8Array, json = true) {
  const dir = mkdtempSync(join(tmpdir(), "diq-observe-test-"))
  try {
    const file = join(dir, "input.jsonl")
    writeFileSync(file, contents)
    return invoke(json ? [file, "--json"] : [file])
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

function row(n: number, changes: Record<string, unknown> = {}) {
  return { ...original, run_id: n.toString(16).padStart(32, "0"), ...changes }
}

function jsonl(...rows: unknown[]) {
  return rows.map((item) => JSON.stringify(item) + "\n").join("")
}

const failedTrust = {
  outcome: "trust-failed",
  group_source: "openssl-verify-callback",
  signature_scheme_id: null,
  cipher_suite_id: null,
  resumption: "unknown",
  http_status: null,
}

test("observe summarizes independent fields and labels unsigned claims in both formats", () => {
  const input = jsonl(row(1), row(2, failedTrust))
  const run = observe(input)
  expect(run.status, run.stderr).toBe(0)
  const report = JSON.parse(run.stdout)
  expect(report.evidence).toBe("unsigned-producer-claims")
  expect(report.summary).toMatchObject({
    input_lines: 2, observations: 2, verified_handshakes: 1, http_statuses_observed: 1,
    verified_hybrid_groups: 1, preverification_group_selections: 1,
  })
  expect(report.observations[0]).toMatchObject({
    ...row(1), line: 1, handshake: "verified", verification: "passed",
    group: { name: "X25519MLKEM768", kind: "hybrid" },
    signature_scheme: "rsa_pss_rsae_sha256", cipher_suite: "TLS_AES_128_GCM_SHA256",
  })
  expect(report.observations[1]).toMatchObject({
    ...row(2, failedTrust), line: 2, handshake: "failed", verification: "trust-failed",
    request: "not-started", resumption: "unknown",
  })
  const human = observe(input, false)
  expect(human.status, human.stderr).toBe(0)
  for (const phrase of ["Unsigned observations", "1 claimed verified", "HTTP 200",
    "seen before failed verification", "rsa_pss_rsae_sha256", "TLS_AES_128_GCM_SHA256"])
    expect(human.stdout).toContain(phrase)
})

test("observe preserves unrecognized IANA IDs and does not infer a group from authentication", () => {
  const input = jsonl(
    row(1, { group_id: 65535, signature_scheme_id: 65000, cipher_suite_id: 65001 }),
    row(2, { group_id: null, group_source: null, group_provenance: "unknown" }),
    row(3, { outcome: "unsupported-session", group_id: null, group_source: null,
      group_provenance: "unknown", signature_scheme_id: null, cipher_suite_id: null,
      http_status: null, resumption: "resumed" }),
  )
  const run = observe(input)
  expect(run.status, run.stderr).toBe(0)
  const report = JSON.parse(run.stdout)
  expect(report.summary).toMatchObject({
    verified_handshakes: 2, verified_hybrid_groups: 0, verified_classical_groups: 0,
    unknown_group_types: 3,
  })
  expect(report.observations[0]).toMatchObject({
    group_id: 65535, signature_scheme_id: 65000, cipher_suite_id: 65001,
    group: { name: null, kind: "unknown" }, signature_scheme: null, cipher_suite: null,
  })
  expect(report.observations[2]).toMatchObject({
    handshake: "unsupported", verification: "unknown", request: "not-started",
    group_id: null, group_provenance: "unknown", resumption: "resumed",
  })
})

test("observe deduplicates equivalent records and excludes runs with conflicting evidence", () => {
  const first = row(1)
  const duplicate = Object.fromEntries(Object.entries(first).reverse())
  const run = observe(jsonl(first, duplicate, row(2), row(2, { http_status: 503 }), row(3)))
  expect(run.status).toBe(2)
  const report = JSON.parse(run.stdout)
  expect(report.issues).toEqual([{ line: 4, reason: "conflicting-run" }])
  expect(report.summary).toMatchObject({
    observations: 2, input_lines: 5, duplicate_lines: 1, quarantined_runs: 1,
    http_statuses_observed: 2,
  })
  expect(report.observations.map(({ line }: { line: number }) => line)).toEqual([1, 5])
})

test("observe quarantines both run IDs from an ambiguous record", () => {
  const first = row(1)
  const second = row(2)
  const ambiguous = JSON.stringify(first).replace('"run_id":', '"run_id":' +
    JSON.stringify(second.run_id) + ',"run_id":')
  const run = observe(jsonl(first, second, row(3)) + ambiguous + "\n")
  expect(run.status).toBe(2)
  const report = JSON.parse(run.stdout)
  expect(report.observations.map(({ run_id }: { run_id: string }) => run_id)).toEqual([row(3).run_id])
  expect(report.summary.quarantined_runs).toBe(2)
})

test("observe rejects inconsistent, unsupported, duplicate-key, and damaged records", () => {
  const invalid = jsonl(
    row(1, { schema_version: 2 }),
    row(2, { producer: "unrecognized" }),
    row(3, { ...failedTrust, http_status: 200 }),
    row(4, { group_source: "openssl-verify-callback" }),
    row(5, { ...failedTrust, signature_scheme_id: 2052 }),
    row(6, { outcome: "handshake-failed", http_status: null }),
    row(7, { resumption: "resumed" }),
    row(8, { group_provenance: "inherited" }),
    row(9, { observed_at: "2026-02-30T00:00:00Z" }),
    row(10, { group_id: 65536 }),
    row(11, { payload: "private-input-marker" }),
    row(12, { outcome: "__proto__" }),
    row(13, { http_status: 103 }),
    row(11),
  )
  const duplicateKey = JSON.stringify(row(14)).replace('"outcome":', '"out\\u0063ome":"connect-failed","outcome":')
  const buffers = [
    Buffer.from(invalid + duplicateKey + "\n"),
    Buffer.from([0xff, 10]),
    Buffer.from("{broken}\n\n" + " ".repeat(4097) + "\n"),
    Buffer.from(JSON.stringify(row(15))),
  ]
  const run = observe(Buffer.concat(buffers))
  expect(run.status).toBe(2)
  expect(run.stdout).not.toContain("private-input-marker")
  const report = JSON.parse(run.stdout)
  expect(report.observations).toEqual([])
  expect(report.summary).toMatchObject({ issue_lines: 19, verified_handshakes: 0, http_statuses_observed: 0 })
  expect(report.issues.slice(-5)).toEqual([
    { line: 16, reason: "invalid-json-or-utf8" },
    { line: 17, reason: "invalid-json-or-utf8" },
    { line: 18, reason: "invalid-json-or-utf8" },
    { line: 19, reason: "line-too-long" },
    { line: 20, reason: "unterminated-line" },
  ])
})

test("observe bounds local inputs and rejects extra arguments", () => {
  expect(invoke([]).status).toBe(2)
  expect(invoke(["one.jsonl", "two.jsonl"]).status).toBe(2)
  expect(invoke(["one.jsonl", "--fail-on-not-pq"]).status).toBe(2)
  expect(invoke([import.meta.dir]).stderr).toContain("regular file")
  expect(observe("x".repeat(4 * 1024 * 1024 + 1)).stderr).toContain("exceeds 4 MiB")
  expect(observe("\n".repeat(4097)).stderr).toContain("exceeds 4096 lines")
  const empty = observe("")
  expect(empty.status, empty.stderr).toBe(0)
  expect(JSON.parse(empty.stdout).summary.observations).toBe(0)
})

test("observe rejects records claiming an unsupported OpenSSL version", () => {
  const run = observe(jsonl(row(1, { openssl_version: "3.4.9" }), row(2)))
  expect(run.status).toBe(2)
  expect(JSON.parse(run.stdout).summary).toMatchObject({ observations: 1, issue_lines: 1 })
})
