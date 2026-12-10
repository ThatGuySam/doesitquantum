#!/usr/bin/env -S bun --no-install
import { join } from "node:path"
import { parseArgs } from "node:util"
import { calendarDate } from "../../../scripts/schema"
import { discoverApps, discoverPackages, encodeChanges, updateDependencies, updateVersions, type RunResult } from "./core"
import { isPackageEcosystem } from "./core/map"
import { APP_STORES } from "./core/sources/apple"
import { CITED_ECOSYSTEMS } from "./core/sources/cited"
import { applyJsonl, readCatalog } from "./local"

const root = join(import.meta.dir, "../../..")
const HELP = `Does It Quantum catalog updater

Usage
  diq-update apply <changes.jsonl> [--dry-run] [--date YYYY-MM-DD]
  diq-update update versions [--ecosystem E] [--limit N] [--cursor KEY] [--out FILE] [--date YYYY-MM-DD]
  diq-update update dependencies [--ecosystem E] [--limit N] [--cursor KEY] [--out FILE] [--date YYYY-MM-DD]
  diq-update discover packages --registry E [--count N] [--limit N] [--cursor RANK] [--out FILE] [--date YYYY-MM-DD]
  diq-update discover apps --store ios|mac [--count N] [--country CC] [--out FILE] [--date YYYY-MM-DD]`

async function writeResult(result: RunResult, out?: string): Promise<number> {
  const { changes, ...report } = result
  const jsonl = encodeChanges(changes)
  if (out) await Bun.write(out, jsonl)
  else process.stdout.write(jsonl)
  console.error(JSON.stringify({ changes: changes.length, ...report }))
  return report.errors.length > 0 && report.sources_succeeded === 0 ? 3 : 0
}

function positiveNumber(value: string | undefined, flag: string): number | undefined {
  if (value === undefined) return undefined
  const number = Number(value)
  if (!Number.isSafeInteger(number) || number < 1) throw new Error(`Use --${flag} with a positive integer`)
  return number
}

async function main(args: string[]): Promise<number> {
  const { values, positionals } = parseArgs({
    args, allowPositionals: true,
    options: {
      "dry-run": { type: "boolean" }, date: { type: "string" }, help: { type: "boolean", short: "h" },
      ecosystem: { type: "string" }, registry: { type: "string" }, store: { type: "string" }, country: { type: "string" },
      count: { type: "string" }, limit: { type: "string" }, cursor: { type: "string" }, out: { type: "string" },
    },
  })
  const [command, file] = positionals
  if (values.help || positionals.length === 0) {
    console.log(HELP)
    return 0
  }
  const date = values.date ?? new Date().toISOString().slice(0, 10)
  if (!calendarDate(date)) throw new Error("Use --date YYYY-MM-DD")
  if (positionals.length !== 2) throw new Error(HELP)
  if (command === "apply" && file) {
    if (Object.keys(values).some((key) => !["dry-run", "date"].includes(key))) throw new Error(HELP)
    const text = await Bun.file(file).text()
    console.log(JSON.stringify(applyJsonl(root, text, { date, dryRun: values["dry-run"] ?? false }), null, 2))
    return 0
  }
  const { cursor, out } = values
  const limit = positiveNumber(values.limit, "limit")
  if (command === "update" && file === "versions") {
    const { ecosystem } = values
    if (ecosystem !== undefined && !isPackageEcosystem(ecosystem) && !CITED_ECOSYSTEMS.some((value) => value === ecosystem)) {
      throw new Error("Use --ecosystem npm|crates|pypi|rubygems|go|tool|server|runtime")
    }
    return writeResult(await updateVersions({ catalog: readCatalog(root), date, limit, cursor, options: { ecosystem } },
      { fetch, githubToken: process.env.DIQ_GITHUB_TOKEN }), out)
  }
  if (command === "update" && file === "dependencies") {
    const { ecosystem } = values
    if (ecosystem !== undefined && !isPackageEcosystem(ecosystem) && ecosystem !== "tool") {
      throw new Error("Use --ecosystem npm|crates|pypi|rubygems|go|tool")
    }
    return writeResult(await updateDependencies({ catalog: readCatalog(root), date, limit, cursor, options: { ecosystem } }, { fetch }), out)
  }
  if (command === "discover" && file === "packages") {
    const { registry } = values
    if (!isPackageEcosystem(registry)) throw new Error("Use --registry npm|crates|pypi|rubygems|go")
    const count = positiveNumber(values.count, "count")
    return writeResult(await discoverPackages({ catalog: readCatalog(root), date, limit, cursor, options: { registry, count } }, { fetch }), out)
  }
  if (command === "discover" && file === "apps") {
    const store = APP_STORES.find((value) => value === values.store)
    if (!store) throw new Error("Use --store ios|mac")
    const count = positiveNumber(values.count, "count")
    return writeResult(await discoverApps({ catalog: readCatalog(root), date, options: { store, count, country: values.country } }, { fetch }), out)
  }
  throw new Error(HELP)
}

try {
  process.exitCode = await main(process.argv.slice(2))
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error))
  process.exitCode = 2
}
