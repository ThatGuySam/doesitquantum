#!/usr/bin/env -S bun --no-install
// Scheduled import: fetch Worker observations, then apply them through the normal gates.
// Exits non-zero when any proposal fails to apply, so the workflow leaves main untouched.
import { join } from "node:path"
import { encodeChanges } from "./core"
import { applyJsonl } from "./local"
import { importLocal } from "./observe-local"

type ApplyReport = ReturnType<typeof applyJsonl>

/** Lines that did not apply for a reason other than already being present. */
export function applyFailures(report: ApplyReport) {
  return report.results.filter(({ status, reason }) => status === "skipped" && reason !== "unchanged")
}

export async function importAndApply(root: string, source: string, now = new Date()) {
  const date = now.toISOString().slice(0, 10)
  const result = await importLocal(root, source, date)
  const report = applyJsonl(root, encodeChanges(result.changes), { date, dryRun: false, recordedAt: now.toISOString() })
  return { result, report, failures: applyFailures(report) }
}

if (import.meta.main) {
  const [source] = process.argv.slice(2)
  if (!source) {
    console.error("Usage: import-run.ts https://OBSERVER/v1/observations")
    process.exit(2)
  }
  const { result, report, failures } = await importAndApply(join(import.meta.dir, "../../.."), source)
  console.log(JSON.stringify({ cursor: result.cursor, changes: result.changes.length, skipped: result.skipped.length,
    files: report.files, failures }, null, 2))
  if (failures.length) process.exit(1)
}
