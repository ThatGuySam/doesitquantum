import { expect, test } from "bun:test"
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { planPage, checkFailed, childEnv, desktopHeartbeat, gate, parseApply, parseReport, readOptions, readProposals, rejected, renderSummary,
  runCheck, scratchDirectory,
  type CheckResult } from "../src/fallback-run"

const now = new Date("2026-12-13T12:00:00.000Z")
const row = (vantage: string, observed_at: string) => JSON.stringify({
  host: "api.stripe.com", port: 443, ip: null, sni: "api.stripe.com", vantage, observed_at,
  probe: "classical-only", offered_groups: ["X25519", "P-256"], outcome: "timeout",
  tls_version: null, entries: [], implementation: "fixture@1",
})
const log = (...rows: string[]) => [{ name: "api.stripe.com.jsonl", text: `${rows.join("\n")}\n` }]

test("treats the desktop as offline once its newest committed observation is too old", () => {
  const files = log(row("tiki", "2026-12-09T08:00:00.000Z"), row("tiki", "2026-12-10T03:42:32.040Z"),
    row("cf-worker:ORD", "2026-12-13T11:00:00.000Z"), "not json", row("tiki", "2026-12-14T00:00:00.000Z"))
  const stale = desktopHeartbeat(files, now, 48)
  expect(stale).toEqual({ last: "2026-12-10T03:42:32.040Z", age_hours: 80.3, max_age_hours: 48, offline: true,
    unreadable: ["api.stripe.com.jsonl:4", "api.stripe.com.jsonl:5"] })
  expect(gate({ force: false }, stale).run).toBe(true)

  const current = desktopHeartbeat(files, now, 96)
  expect(current.offline).toBe(false)
  expect(gate({ force: false }, current)).toMatchObject({ run: false })
  expect(gate({ force: true }, current).run).toBe(true)

  const absent = desktopHeartbeat(log(row("cf-worker:ORD", "2026-12-13T11:00:00.000Z")), now, 48)
  expect(absent).toMatchObject({ last: null, age_hours: null, offline: true })
  expect(gate({ force: false }, absent).run).toBe(true)
})

test("only a dated row with the exact desktop vantage counts as a heartbeat", () => {
  const recent = "2026-12-13T11:00:00.000Z"
  // Worker rows, look-alike labels and rows with no usable date never make the desktop look current.
  for (const vantage of ["cf-worker:ORD", "tiki:ORD", "Tiki", "tiki ", "cf-worker:tiki"]) {
    expect(desktopHeartbeat(log(row(vantage, recent)), now, 48)).toMatchObject({ last: null, offline: true })
  }
  const undated = log(JSON.stringify({ vantage: "tiki" }), JSON.stringify({ vantage: "tiki", observed_at: 1765623600000 }),
    JSON.stringify({ vantage: "tiki", observed_at: "soon" }), JSON.stringify(["tiki", recent]))
  expect(desktopHeartbeat(undated, now, 48)).toMatchObject({ last: null, offline: true,
    unreadable: [1, 2, 3, 4].map((line) => `api.stripe.com.jsonl:${line}`) })
  // Five minutes of clock skew is allowed. Anything later is listed and ignored.
  expect(desktopHeartbeat(log(row("tiki", "2026-12-13T12:04:59.000Z")), now, 48)).toMatchObject({ age_hours: 0, offline: false })
  expect(desktopHeartbeat(log(row("tiki", "2026-12-13T12:05:01.000Z")), now, 48)).toMatchObject({ last: null, offline: true })
  // The limit itself still counts as current.
  expect(desktopHeartbeat(log(row("tiki", "2026-12-11T12:00:00.000Z")), now, 48)).toMatchObject({ age_hours: 48, offline: false })
  expect(desktopHeartbeat(log(row("tiki", "2026-12-11T11:59:59.000Z")), now, 48).offline).toBe(true)
})

test("invalid dates, missing observation fields and wrong filenames cannot suppress a run", () => {
  const files = log(row("tiki", "2026-12-13"), row("tiki", "2026-12-13T11:00:00Z"),
    JSON.stringify({ vantage: "tiki", observed_at: "2026-12-13T11:00:00.000Z" }))
  files.push({ name: "example.com.jsonl", text: row("tiki", "2026-12-13T11:00:00.000Z") })
  const heartbeat = desktopHeartbeat(files, now, 48)
  expect(heartbeat.unreadable).toHaveLength(4)
  expect(heartbeat.offline).toBe(true)
})

test("bounds the workflow inputs and falls back to defaults on a scheduled run", () => {
  expect(readOptions({ FALLBACK_FORCE: "", FALLBACK_CHECKS: "", FALLBACK_LIMIT: "", FALLBACK_CURSOR: "", FALLBACK_MAX_AGE_HOURS: "" }, now))
    .toEqual({ force: false, checks: ["versions", "dependencies"], limit: 50, cursor: undefined, maxAgeHours: 48, date: "2026-12-13" })
  expect(readOptions({ FALLBACK_FORCE: "true", FALLBACK_CHECKS: "versions", FALLBACK_LIMIT: "200", FALLBACK_CURSOR: "npm/@scope/name" }, now))
    .toMatchObject({ force: true, checks: ["versions"], limit: 200, cursor: "npm/@scope/name" })
  for (const env of [{ FALLBACK_LIMIT: "0" }, { FALLBACK_LIMIT: "201" }, { FALLBACK_LIMIT: "5; id" }, { FALLBACK_MAX_AGE_HOURS: "1e3" },
    { FALLBACK_CHECKS: "observe" }, { FALLBACK_FORCE: "yes" }, { FALLBACK_CURSOR: "../x" }, { FALLBACK_CURSOR: "npm/a b" },
    { FALLBACK_CURSOR: "--out" }, { FALLBACK_CURSOR: "npm/a`id`" }, { FALLBACK_CURSOR: "npm/a\n--date" }, { FALLBACK_CHECKS: "signals" },
    { FALLBACK_CURSOR: "npm/../x" }, { FALLBACK_CURSOR: "npm/./x" }, { FALLBACK_CURSOR: "npm/a/.." },
    { FALLBACK_CURSOR: "npm" }, { FALLBACK_CURSOR: "npm//a" }, { FALLBACK_CURSOR: "npm/a/" }]) {
    expect(() => readOptions(env, now)).toThrow()
  }
  // Dots inside a segment stay valid, as in real package names.
  expect(readOptions({ FALLBACK_CURSOR: "npm/socket.io..client" }, now).cursor).toBe("npm/socket.io..client")
})

test("reads the run report from the last stderr line and the dry-run verdicts", () => {
  const report = { changes: 1, skipped: [{ key: "npm/a", reason: "same version" }], errors: [], cursor: "npm/a", sources_succeeded: 2 }
  expect(parseReport(`warning from a dependency\n${JSON.stringify(report)}\n`)).toEqual(report)
  expect(parseReport("Use --date YYYY-MM-DD\n")).toBeNull()
  const apply = parseApply(JSON.stringify({ dry_run: true, files: [], results: [
    { line: 1, path: "catalog/npm/a.md", status: "applied" }, { line: 2, path: "catalog/npm/b.md", status: "skipped", reason: "unchanged" },
    { line: 3, path: "catalog/npm/c.md", status: "skipped", reason: "stale expectation" }] }))
  expect(rejected(apply ?? []).map(({ line }) => line)).toEqual([3])
  expect(parseApply("Catalog must contain an entry")).toBeNull()
})

const change = (key: string, from: string, to: string) => JSON.stringify({ op: "set", key, path: `catalog/${key}.md`,
  expect: { latest_known_version: from }, fields: { latest_known_version: to, latest_known_version_checked: "2026-12-13" },
  method: "npm-registry-latest", evidence: [{ url: `https://registry.npmjs.org/${key.slice(4)}/latest`, retrieved_at: "2026-12-13T12:00:00.000Z" }] })
const options = readOptions({}, now)
const heartbeat = desktopHeartbeat([], now, 48)
const context = { event: "workflow_dispatch", ref: "main", sha: "341a8bc0000000000000" }

test("renders partial progress, verdicts and resume inputs without passing source markup through", () => {
  const proposals = readProposals([change("npm/axios", "1.0.0", "1.1.0"), change("npm/evil", "1.0.0", "2.0|<img src=x>`")].join("\n"))
  const result: CheckResult = { check: "versions", exit: 0, seconds: 4.2, proposals, diagnostics: "",
    report: { changes: 2, skipped: [{ key: "npm/left-pad", reason: "same version" }], cursor: "npm/evil", sources_succeeded: 3,
      errors: [{ host: "registry.npmjs.org", url: "https://registry.npmjs.org/gone/latest", status: 404, message: "HTTP 404" }] },
    apply: [{ line: 1, path: "catalog/npm/axios.md", status: "applied" }, { line: 2, path: "catalog/npm/evil.md", status: "skipped", reason: "stale" }] }
  expect(checkFailed(result)).toBe(false)
  const summary = renderSummary({ heartbeat, decision: gate(options, heartbeat), options, results: [result], context })
  expect(summary).toContain("### versions (partial)")
  expect(summary).toContain("| 1 | npm/axios | version 1.0.0 → 1.1.0 |")
  expect(summary).toContain("would apply")
  expect(summary).toContain("rejected: stale")
  expect(summary).toContain("2.0\\|\\<img src=x\\>\\`")
  expect(summary).not.toMatch(/[^\\]<img/)
  expect(summary).toContain("FALLBACK_CHECKS=versions FALLBACK_CURSOR=npm/evil")
  expect(summary).toContain("- same version: 1, for example npm/left-pad")
  expect(summary).toContain("registry.npmjs.org: HTTP 404")
})

test("a stopped or sourceless check fails with its diagnostics, and a skipped run says why", () => {
  const stopped: CheckResult = { check: "dependencies", exit: null, seconds: 240, report: null, proposals: [], apply: null,
    diagnostics: "Stopped by SIGTERM. The limit was 240 s." }
  const sourceless: CheckResult = { ...stopped, check: "versions", exit: 3, diagnostics: "",
    report: { changes: 0, skipped: [], errors: [], cursor: null, sources_succeeded: 0 } }
  expect([stopped, sourceless].map((result) => checkFailed(result))).toEqual([true, true])
  const summary = renderSummary({ heartbeat, decision: gate(options, heartbeat), options, results: [stopped, sourceless], context })
  expect(summary).toContain("### dependencies (failed)")
  expect(summary).toContain("Stopped by SIGTERM")
  expect(summary).toContain("Exit 3 means every requested source failed")

  const current = desktopHeartbeat(log(row("tiki", "2026-12-13T08:00:00.000Z")), now, 48)
  const skipped = renderSummary({ heartbeat: current, decision: gate(options, current), options, results: [], context })
  expect(skipped).toContain("The observation is current.")
  expect(skipped).toContain("Checks skipped")
  // The heartbeat proves only that observation rows were pushed, and the summary says so.
  expect(skipped).toContain("cannot confirm that version or dependency checks ran")
})

test("a run report cursor with a dot segment gets no resume command", () => {
  const result: CheckResult = { check: "versions", exit: 0, seconds: 1, proposals: [], apply: null, diagnostics: "",
    report: { changes: 0, skipped: [], errors: [], cursor: "npm/../x", sources_succeeded: 1 } }
  const summary = renderSummary({ heartbeat, decision: gate(options, heartbeat), options, results: [result], context })
  expect(summary).not.toContain("More entries remain")
})

test("the example stays read-only, bounded and on the repository's pinned Bun and actions", () => {
  const workflows = join(import.meta.dir, "../../../.github/workflows")
  const text = readFileSync(join(import.meta.dir, "../examples/updater-fallback.yml"), "utf8")
  const { packageManager } = JSON.parse(readFileSync(join(import.meta.dir, "../../../package.json"), "utf8"))
  expect(text).toContain(`bun-version: "${packageManager.split("@")[1]}"`)
  expect(text).not.toMatch(/^\s*schedule:/m)
  expect(text).toContain("persist-credentials: false")
  expect(text).toContain("bun install --frozen-lockfile --ignore-scripts")
  const pinned = readFileSync(join(workflows, "validate.yml"), "utf8")
  const uses = text.split("\n").filter((line) => /^\s*(?:- )?uses:/.test(line)).map((line) => line.trim())
  expect(uses.length).toBeGreaterThan(0)
  for (const line of uses) {
    expect(line).toMatch(/^uses: [\w.-]+\/[\w.-]+@[0-9a-f]{40} # v\S+$/)
    expect(pinned).toContain(line)
  }
  expect(text).toMatch(/^permissions:\n  contents: read\n\n/m)
  expect(text).not.toMatch(/: write\b|secrets\.|github\.token|GITHUB_TOKEN|git (?:push|commit|add)/)
  expect(text).toMatch(/^    timeout-minutes: \d+$/m)
  expect(text).toContain("workflow_dispatch:")
  expect(text).toContain("cancel-in-progress: true")
  // Inputs reach the helper as environment values only. No expression is expanded inside a shell command.
  const expanded = text.split("\n").filter((line) => line.includes("${{"))
  expect(expanded.length).toBe(6)
  for (const line of expanded) expect(line).toMatch(/^\s+(?:group|FALLBACK_[A-Z_]+): /)
  // It leaves TLS observation, state and writes to other jobs.
  expect(text).not.toMatch(/update observe|import-run|update signals|update apply|readme:apply/)
})

test("the child environment carries only set values of PATH, HOME and TMPDIR", () => {
  // GitHub runners normally leave TMPDIR unset. It must be absent, not the text "undefined".
  const runner = childEnv({ PATH: "/usr/bin", HOME: "/home/runner", TMPDIR: undefined, GITHUB_TOKEN: "not-a-token", FALLBACK_CURSOR: "npm/a" })
  expect(runner).toEqual({ PATH: "/usr/bin", HOME: "/home/runner" })
  expect("TMPDIR" in runner).toBe(false)
  expect(childEnv({ PATH: "/usr/bin", HOME: "/h", TMPDIR: "/tmp/x" })).toEqual({ PATH: "/usr/bin", HOME: "/h", TMPDIR: "/tmp/x" })
  expect(childEnv({})).toEqual({})
})

test("daily rotation covers a short last page and respects an explicit cursor", () => {
  const keys = ["npm/d", "npm/a", "npm/c", "npm/b", "npm/e"]
  const options = readOptions({ FALLBACK_LIMIT: "2" }, now)
  const pages = [1, 2, 3, 4].map(day => planPage({ ...options, date: `1970-01-0${day}` }, keys, true))
  expect(pages.map(({ options }) => options.cursor)).toEqual([undefined, "npm/b", "npm/d", undefined])
  expect(pages.map(({ expected }) => expected.cursor)).toEqual(["npm/b", "npm/d", null, "npm/b"])
  expect(pages.slice(0, 3).flatMap(({ expected }) => expected.keys)).toEqual(keys.toSorted())
  expect(planPage({ ...options, cursor: "npm/a" }, keys, true).options.cursor).toBe("npm/a")
  expect(planPage(options, [], true).expected).toEqual({ keys: [], cursor: null })
  expect(() => planPage({ ...options, cursor: "npm/typo" }, keys, false)).toThrow("eligible")
  expect(planPage(options, keys, false).expected.keys).toEqual(["npm/a", "npm/b"])
  expect(planPage({ ...options, cursor: "npm/d" }, keys, false).expected).toEqual({ keys: ["npm/e"], cursor: null })
})

test("rejects malformed reports and requires dry-run proof for every proposal", () => {
  const report = { changes: 1, skipped: [], errors: [], cursor: "npm/axios", sources_succeeded: 1 }
  const verdict = { line: 1, path: "catalog/npm/axios.md", status: "applied" as const }
  for (const invalid of [{ cursor: "../nowhere" }, { changes: -1 }, { changes: 1.5 }, { skipped: [null] },
    { sources_succeeded: "1" }, { errors: [{}] }, { cursor: undefined }]) {
    expect(parseReport(JSON.stringify({ ...report, ...invalid }))).toBeNull()
  }
  expect(parseApply(JSON.stringify({ dry_run: false, results: [verdict] }))).toBeNull()
  for (const invalid of [{ line: 0 }, { status: "unexpected" }, { status: "skipped" }, { path: undefined }]) {
    expect(parseApply(JSON.stringify({ dry_run: true, results: [{ ...verdict, ...invalid }] }))).toBeNull()
  }
  const result: CheckResult = {
    check: "versions", startCursor: "npm/a", exit: 0, seconds: 1, diagnostics: "", report, apply: [verdict],
    proposals: readProposals(change("npm/axios", "1.0.0", "1.1.0")), expected: { keys: ["npm/axios"], cursor: "npm/axios" },
  }
  expect(checkFailed(result)).toBe(false)
  for (const invalid of [
    { proposals: [] }, { apply: null }, { apply: [] }, { apply: [verdict, verdict] },
    { apply: [{ ...verdict, line: 2 }] }, { apply: [{ ...verdict, path: "catalog/npm/other.md" }] },
    { startCursor: "npm/axios" }, { report: { ...report, cursor: "npm/zzz" } },
    { expected: { keys: ["npm/other"], cursor: "npm/axios" } },
    { expected: { keys: ["npm/axios", "npm/missing"], cursor: "npm/axios" } },
  ]) {
    const broken = { ...result, ...invalid }
    expect(checkFailed(broken)).toBe(true)
    const summary = renderSummary({ heartbeat, decision: gate(options, heartbeat), options, results: [broken], context })
    expect(summary).toContain("Retry the same page")
    expect(summary).not.toContain("More entries remain")
    expect(summary).not.toContain("would apply")
  }
})

test("uses a fresh directory outside the checkout and runs only the bounded preview CLI", () => {
  const scratch = mkdtempSync(join(tmpdir(), "diq-fallback-fixture-"))
  try {
    const root = join(scratch, "checkout")
    const dir = join(root, "packages/updater/src")
    mkdirSync(dir, { recursive: true })
    const alias = join(scratch, "checkout-link")
    symlinkSync(dir, alias, "dir")
    expect(() => scratchDirectory(root, root)).toThrow("outside")
    expect(() => scratchDirectory(root, alias)).toThrow("outside")
    const out = scratchDirectory(root, scratch)
    expect(scratchDirectory(root, scratch)).not.toBe(out)
    const proposal = change("npm/axios", "1.0.0", "1.1.0")
    const fixture = `
      const args = process.argv.slice(2)
      const file = ${JSON.stringify(join(out, "versions.jsonl"))}
      const expected = args[0] === "update"
        ? ["update", "versions", "--dry-run", "--date", "2026-12-13", "--limit", "1", "--out", file, "--cursor", "npm/a"]
        : ["apply", file, "--dry-run", "--date", "2026-12-13"]
      if (JSON.stringify(args) !== JSON.stringify(expected)) throw new Error("Unexpected CLI arguments")
      if (args[0] === "update") {
        await Bun.write(file, ${JSON.stringify(proposal)})
        console.error(JSON.stringify({ changes: 1, skipped: [], errors: [], cursor: "npm/axios", sources_succeeded: 1 }))
      } else {
        console.log(JSON.stringify({ dry_run: true, results: [{ line: 1, path: "catalog/npm/axios.md", status: "applied" }] }))
      }`
    writeFileSync(join(dir, "cli.ts"), fixture)
    const plan = planPage({ ...options, cursor: "npm/a", limit: 1 }, ["npm/a", "npm/axios", "npm/next"], false)
    const result = runCheck(root, "versions", plan.options, out, plan.expected)
    expect(checkFailed(result)).toBe(false)
    expect(result.proposals.map(({ key }) => key)).toEqual(["npm/axios"])
    expect(result.apply).toEqual([{ line: 1, path: "catalog/npm/axios.md", status: "applied" }])
    expect(result.report?.cursor).toBe("npm/axios")
  } finally {
    rmSync(scratch, { recursive: true, force: true })
  }
})

test("one failed Go release list leaves other checked proposals reviewable", () => {
  const url = "https://go.dev/dl/?mode=json"
  const shared = ["go/crypto/tls", "go/net/http"]
  const keys = [...shared, "npm/axios"]
  const expected = { keys, cursor: "npm/axios", sharedSources: new Map([[url, shared]]) }
  const report = {
    changes: 1, skipped: [], sources_succeeded: 1, cursor: expected.cursor,
    errors: [{ host: "go.dev", url, status: 200, message: "Expected a release list" }],
  }
  const result: CheckResult = {
    check: "versions", expected, report, startCursor: "go/a", exit: 0, seconds: 1, diagnostics: "",
    proposals: readProposals(change("npm/axios", "1.0.0", "1.1.0")),
    apply: [{ line: 1, path: "catalog/npm/axios.md", status: "applied" }],
  }
  const summary = renderSummary({ heartbeat, decision: gate(options, heartbeat), options, results: [result], context })
  expect(checkFailed(result)).toBe(false)
  expect(summary).toContain("### versions (partial)")
  expect(summary).toContain("would apply")
  expect(summary).toContain("FALLBACK_CHECKS=versions FALLBACK_CURSOR=go/a")
  expect(checkFailed({ ...result, expected: { ...expected, keys: [...keys, "go/missing"] } })).toBe(true)
  expect(checkFailed({ ...result, expected: { keys, cursor: expected.cursor } })).toBe(true)
  expect(checkFailed({ ...result, report: { ...report, cursor: "npm/other" } })).toBe(true)
  expect(checkFailed({ ...result, report: { ...report, sources_succeeded: 0 } })).toBe(true)
  expect(checkFailed({ ...result, apply: null })).toBe(true)
})

test("a source that answered another dependency cannot hide an unsupported package", () => {
  const keys = ["go/golang.org/x/crypto/ssh", "npm/axios"]
  const result: CheckResult = {
    check: "dependencies", exit: 0, seconds: 1, proposals: [], diagnostics: "", apply: null,
    expected: { keys, cursor: null },
    report: {
      changes: 0, errors: [], cursor: null, sources_succeeded: 1,
      skipped: [
        { key: keys[0]!, reason: "Go module requirements do not identify one package's dependencies" },
        { key: keys[1]!, reason: "same dependencies" },
      ],
    },
  }
  const summary = () => renderSummary({ heartbeat, decision: gate(options, heartbeat), options, results: [result], context })
  expect(checkFailed(result)).toBe(false)
  expect(summary()).toContain("### dependencies (partial)")
  expect(summary()).toContain("Retry the same page")
  result.report!.sources_succeeded = 2
  result.report!.skipped[0]!.reason = "same dependencies"
  expect(summary()).toContain("### dependencies (completed)")
  expect(summary()).not.toContain("Retry the same page")
})

test("a version 404 cannot also account for another missing key", () => {
  const result: CheckResult = {
    check: "versions", exit: 0, seconds: 1, proposals: [], diagnostics: "", apply: null,
    expected: { keys: ["npm/a", "npm/b", "npm/c"], cursor: null },
    report: {
      changes: 0, sources_succeeded: 1, cursor: null,
      skipped: [{ key: "npm/a", reason: "HTTP 404" }, { key: "npm/b", reason: "same version" }],
      errors: [{ host: "registry.npmjs.org", url: "https://registry.npmjs.org/a/latest", status: 404, message: "HTTP 404" }],
    },
  }
  expect(checkFailed(result)).toBe(true)
  expect(checkFailed({ ...result, expected: { keys: ["npm/a", "npm/b"], cursor: null } })).toBe(false)
})
