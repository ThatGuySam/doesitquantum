import { expect, test } from "bun:test"
import { checkFailed, parseReport, readProposals, type CheckResult } from "../src/fallback-run"

// Run the real CLI in an isolated process. Both the catalog and all network responses are fixtures.
function run(args: string[], roster?: unknown) {
  const wrapper = `
    import { mock } from "bun:test"
    const { args, roster } = JSON.parse(process.env.FIXTURE)
    const rows = ["a", "b", "c"].map((id) => ({
      key: "npm/" + id, path: "catalog/npm/" + id + ".md", text: "",
      entry: { ecosystem: "npm", id, name: id, registry: "npm/" + id, dependencies: [],
        latest_known_version: "1.0.0", latest_known_version_checked: "2026-12-02" },
    }))
    mock.module("./local.ts", () => ({ readCatalog: () => rows, applyJsonl: () => { throw Error("unexpected apply") } }))
    globalThis.fetch = async (input) => {
      if (roster) return Response.json(roster)
      const name = new URL(input).pathname.split("/")[1]
      return name === "b" ? Response.json({ name, version: "1.0.0" }) : new Response(null, { status: 404 })
    }
    process.argv = ["bun", "cli.ts", ...args]
    await import("./cli.ts")
  `
  const result = Bun.spawnSync({
    cmd: [process.execPath, "--no-install", "--no-env-file", "-e", wrapper],
    cwd: new URL("../src/", import.meta.url).pathname, env: { FIXTURE: JSON.stringify({ args, roster }) },
    stdout: "pipe", stderr: "pipe",
  })
  const diagnostics = result.stderr.toString()
  return { exit: result.exitCode, diagnostics, output: result.stdout.toString() }
}

for (const args of [
  ["update", "versions", "--cursor", "zzz"],
  ["update", "dependencies", "--cursor", "npm/../z"],
  ["discover", "images", "--cursor", "1e2"],
  ["discover", "packages", "--registry", "npm", "--cursor", ""],
]) {
  test("rejects malformed resume input for " + args.slice(0, 2).join(" "), () => {
    const result = run(args, { next: null, results: [] })
    expect(result.exit).toBe(2)
    expect(result.diagnostics).toContain("--cursor")
  })
}

test("image dry runs accept the same proposal-only flag as other discovery commands", () => {
  const result = run(["discover", "images", "--image", "scratch", "--dry-run"])
  expect(result.exit).toBe(0)
  expect(result.output).toBe("")
  expect(JSON.parse(result.diagnostics)).toMatchObject({ changes: 0, cursor: null, sources_succeeded: 0 })
})

test("image discovery advances beyond an exhausted page with a successor", () => {
  const listed = { name: "scratch", namespace: "library" }
  const next = "https://hub.docker.com/v2/namespaces/library/repositories?page=2"
  for (const results of [[], [listed]]) {
    const result = run(["discover", "images", "--cursor", "10"], { next, results })
    expect(result.exit).toBe(0)
    expect(result.output).toBe("")
    expect(JSON.parse(result.diagnostics)).toEqual({ changes: 0, skipped: [], errors: [], sources_succeeded: 1, cursor: "100" })
  }
  const final = run(["discover", "images", "--cursor", "100"], { next: null, results: [listed] })
  expect(final.exit).toBe(0)
  expect(JSON.parse(final.diagnostics)).toMatchObject({ changes: 0, cursor: null, skipped: [{ key: "docker-images/scratch" }] })
})

for (const [label, roster] of Object.entries({
  "invalid continuation type": { next: true, results: [] },
  "empty continuation": { next: "", results: [] },
  "oversized listing": { next: null, results: Array(101).fill({ name: "scratch", namespace: "library" }) },
})) {
  test("reports a source failure for a Docker Hub page with " + label, () => {
    const result = run(["discover", "images"], roster)
    expect(result.exit).toBe(3)
    const report = JSON.parse(result.diagnostics)
    expect(report).toMatchObject({ cursor: null, changes: 0, sources_succeeded: 0 })
    expect(report.errors).toHaveLength(1)
  })
}

test("empty, skipped, mixed and failed sweeps retain the CLI and fallback report contract", () => {
  for (const check of ["versions", "dependencies"] as const) {
    function page(limit: number, keys: string[], cursor: string | null, startCursor?: string, date = "2026-12-04"): CheckResult {
      const result = run(["update", check, "--dry-run", "--date", date, "--limit", String(limit),
        ...(startCursor ? ["--cursor", startCursor] : [])])
      return { ...result, check, startCursor, expected: { keys, cursor }, seconds: 0, apply: null,
        report: parseReport(result.diagnostics), proposals: readProposals(result.output) }
    }
    const empty = page(1, [], null, "npm/c")
    expect(checkFailed(empty)).toBe(false)
    expect(empty.report).toMatchObject({ sources_succeeded: 0, cursor: null, errors: [], skipped: [] })
    const mixed = page(2, ["npm/a", "npm/b"], "npm/b")
    expect(checkFailed(mixed)).toBe(false)
    expect(mixed.report?.errors).toHaveLength(1)
    expect(mixed.report?.sources_succeeded).toBe(1)
    const failed = page(1, ["npm/a"], "npm/a")
    expect(failed.exit).toBe(3)
    expect(checkFailed(failed)).toBe(true)
    expect(failed.report?.cursor).toBe("npm/a")
    if (check === "versions") {
      const skipped = page(1, ["npm/a"], "npm/a", undefined, "2026-12-01")
      expect(checkFailed(skipped)).toBe(false)
      expect(skipped.report).toMatchObject({ cursor: "npm/a", sources_succeeded: 0, errors: [] })
      expect(skipped.report?.skipped).toHaveLength(1)
    }
  }
})
