import { afterEach, expect, test } from "bun:test"
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { importAndApply } from "../src/import-run"
import { readObservations } from "../src/core/observations"
import { parseTlsState } from "../src/core/tls-state"

const repo = join(import.meta.dir, "../../..")
const host = "storage.googleapis.com"
const source = "https://does-it-quantum-tls-observer.example.workers.dev/v1/observations"
const fixture = readObservations(readFileSync(join(import.meta.dir, "fixtures/tls/storage.googleapis.com.jsonl"), "utf8"))
const realFetch = globalThis.fetch
let root = ""

afterEach(() => {
  globalThis.fetch = realFetch
  if (root) rmSync(root, { recursive: true, force: true })
})

function checkout() {
  root = mkdtempSync(join(process.env.TMPDIR ?? tmpdir(), "diq-import-"))
  mkdirSync(join(root, "catalog/cloud"), { recursive: true })
  mkdirSync(join(root, "packages/updater"), { recursive: true })
  const entry = readFileSync(join(repo, "catalog/cloud/linear-api.md"), "utf8").replaceAll("api.linear.app", host)
  writeFileSync(join(root, "catalog/cloud/linear-api.md"), entry)
  writeFileSync(join(root, "packages/updater/observe-targets.json"),
    JSON.stringify({ targets: [{ host, provider: "google" }], opt_out: [] }))
  cpSync(join(repo, "scripts"), join(root, "scripts"), { recursive: true })
  writeFileSync(join(root, "scripts/duplicate-allowlist.json"), "{}\n")
  return root
}

function serve(body: unknown) {
  globalThis.fetch = (async () => Response.json({ generation: "0123456789abcdef0123456789abcdef", ...(body as object) })) as unknown as typeof fetch
}

test("imports, applies and records the cursor, then repeats as a no-op", async () => {
  const dir = checkout()
  const rows = fixture.map((row) => ({ ...row, vantage: "cf-worker:ORD", implementation: `ts-raw@${"b".repeat(40)}`, entries: [] }))
  serve({ observations: rows, cursor: 3, more: false })
  const now = new Date(Date.parse(rows[2]!.observed_at) + 3600_000)
  const first = await importAndApply(dir, source, now)
  expect(first.failures).toEqual([])
  expect(first.report.files).toEqual(["observations/tls-state.json", `observations/tls/${host}.jsonl`])
  const log = readObservations(readFileSync(join(dir, `observations/tls/${host}.jsonl`), "utf8"))
  expect(log.map(({ entries }) => entries)).toEqual(Array(3).fill(["cloud/linear-api"]))
  expect(parseTlsState(readFileSync(join(dir, "observations/tls-state.json"), "utf8"))).toMatchObject({ cursor: 3, source })

  serve({ observations: [], cursor: 3, more: false })
  const again = await importAndApply(dir, source, now)
  expect(again.failures).toEqual([])
  expect(again.report.files).toEqual([])
})

test("hostile input fails before anything is written", async () => {
  const dir = checkout()
  serve({ observations: [{ ...fixture[0], host: "metadata.internal.example", vantage: "cf-worker:ORD" }], cursor: 1, more: false })
  await expect(importAndApply(dir, source)).rejects.toThrow()
  expect(existsSync(join(dir, "observations"))).toBe(false)
})
