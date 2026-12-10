#!/usr/bin/env -S bun --no-install
import { join } from "node:path"
import { parseArgs } from "node:util"
import { calendarDate } from "../../../scripts/schema"
import { applyJsonl } from "./local"

const root = join(import.meta.dir, "../../..")
const HELP = `Does It Quantum catalog updater

Usage
  diq-update apply <changes.jsonl> [--dry-run] [--date YYYY-MM-DD]`

async function main(args: string[]): Promise<number> {
  const { values, positionals } = parseArgs({
    args, allowPositionals: true,
    options: { "dry-run": { type: "boolean" }, date: { type: "string" }, help: { type: "boolean", short: "h" } },
  })
  const [command, file] = positionals
  if (values.help || positionals.length === 0) {
    console.log(HELP)
    return 0
  }
  const date = values.date ?? new Date().toISOString().slice(0, 10)
  if (!calendarDate(date)) throw new Error("Use --date YYYY-MM-DD")
  if (command !== "apply" || !file || positionals.length !== 2) throw new Error(HELP)
  const text = await Bun.file(file).text()
  console.log(JSON.stringify(applyJsonl(root, text, { date, dryRun: values["dry-run"] ?? false }), null, 2))
  return 0
}

try {
  process.exitCode = await main(process.argv.slice(2))
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error))
  process.exitCode = 2
}
