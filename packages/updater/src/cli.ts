#!/usr/bin/env -S bun --no-install
import { mkdir, rename, unlink } from "node:fs/promises"
import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { parseArgs } from "node:util"
import { catalogKey } from "../../../scripts/product"
import { calendarDate } from "../../../scripts/schema"
import { readCatalogFlags } from "../../../scripts/catalog-flags"
import { latestFlags } from "../../../scripts/flags"
import { catalogCoverage, digestChanges, digestRange, discoverApps, discoverImages, discoverPackages, encodeChanges, parseSignals, parseSignalState, reviewDevTools, updateDependencies, updateSignals, updateVersions, type RunResult } from "./core"
import { isPackageEcosystem } from "./core/map"
import { ADDITIONAL_APP_STORES, discoverStoreApps } from "./core/commands/discover-store-apps"
import { checkGoHistory } from "./core/commands/go-history"
import { APP_STORES } from "./core/sources/apple"
import { CITED_ECOSYSTEMS } from "./core/sources/cited"
import { digestLocal } from "./digest-local"
import { importLocal, observeLocal } from "./observe-local"
import { applyJsonl, readCatalog } from "./local"
import { inferencePlan } from "./inference-local"

const root = join(import.meta.dir, "../../..")
const HELP = `Does It Quantum catalog updater

Usage
  diq-update coverage [--date YYYY-MM-DD] [--max-age-days N] [--limit N] [--out FILE]
  diq-update check go-history [--limit N] [--cursor KEY] [--out FILE]
  diq-update flags [--open] [--out FILE]
  diq-update apply <changes.jsonl> [--dry-run] [--date YYYY-MM-DD]
  diq-update apply --generated-docs
  diq-update classify dev-tools [--out FILE] [--date YYYY-MM-DD]
  diq-update update versions [--ecosystem E] [--limit N] [--cursor KEY] [--out FILE] [--date YYYY-MM-DD]
  diq-update update digest --since 24h [--end ISO] [--format markdown|text|html | --proposals] [--out FILE]
  diq-update update signals [--id ID] [--limit N] [--state FILE] [--out FILE]
  diq-update update observe --state DIR [--initial] [--implementation ts-raw@VERSION] [--out FILE]
  diq-update update observe --import https://OBSERVER/v1/observations [--date YYYY-MM-DD] [--out FILE]
  diq-update update dependencies [--ecosystem E] [--limit N] [--cursor KEY] [--out FILE] [--date YYYY-MM-DD]
  diq-update update dependency-inference [--out FILE] [--date YYYY-MM-DD]
  diq-update discover packages --registry E [--count N] [--limit N] [--cursor RANK] [--out FILE] [--date YYYY-MM-DD]
  diq-update discover images [--image NAME] [--limit N] [--cursor OFFSET] [--out FILE] [--date YYYY-MM-DD]
  diq-update discover apps --store ios|mas|play|winget [--count N] [--country CC] [--out FILE] [--date YYYY-MM-DD]

The update versions, update dependencies and discover commands accept
--dry-run. They only propose changes.

Coverage reports recorded dates older than 30 days by default, missing evidence
and unlisted dependencies. Discovery ranks by distinct consumers, considering
runtime use first, then possible, build and contextual references. --limit caps
each review list for evidence and discovery without changing the totals.
The coverage report makes no network requests.
check go-history reads secondary module metadata from the Go proxy. It writes
a review report only. The cursor is the last reviewed go/ module key.`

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
      "generated-docs": { type: "boolean" },
      "max-age-days": { type: "string" },
      "dry-run": { type: "boolean" }, date: { type: "string" }, help: { type: "boolean", short: "h" },
      open: { type: "boolean" }, initial: { type: "boolean" }, import: { type: "string" }, state: { type: "string" }, implementation: { type: "string" },
      since: { type: "string" }, end: { type: "string" }, format: { type: "string" }, proposals: { type: "boolean" },
      id: { type: "string" }, ecosystem: { type: "string" }, registry: { type: "string" }, store: { type: "string" }, country: { type: "string" },
      image: { type: "string" }, count: { type: "string" }, limit: { type: "string" }, cursor: { type: "string" }, out: { type: "string" },
    },
  })
  const [command, file] = positionals
  if (values.help || positionals.length === 0) {
    console.log(HELP)
    return 0
  }
  if (command === "apply" && values["generated-docs"]) {
    if (positionals.length !== 1 || Object.keys(values).length !== 1) throw new Error(HELP)
    return Bun.spawnSync([process.execPath, join(root, "scripts/catalog.ts"), "readme:apply"],
      { stdin: "inherit", stdout: "inherit", stderr: "inherit" }).exitCode
  }
  const selection: Record<string, string[]> = {
    "check go-history": ["limit", "cursor", "out"],
    coverage: ["date", "max-age-days", "limit", "out"],
    flags: ["open", "out"],
    apply: ["date", "dry-run"],
    "classify dev-tools": ["date", "out"],
    "update digest": ["since", "end", "format", "proposals", "out"],
    "update signals": ["id", "limit", "state", "out"],
    "update observe": ["state", "initial", "implementation", "import", "date", "out"],
    "update versions": ["date", "dry-run", "ecosystem", "cursor", "limit", "out"],
    "update dependencies": ["date", "dry-run", "ecosystem", "cursor", "limit", "out"],
    "update dependency-inference": ["date", "out"],
    "discover packages": ["date", "dry-run", "registry", "count", "cursor", "limit", "out"],
    "discover images": ["date", "dry-run", "image", "cursor", "limit", "out"],
    "discover apps": ["date", "dry-run", "store", "country", "count", "out"],
  }
  const route = command === "apply" ? "apply" : positionals.join(" ")
  const accepted = selection[route]
  if (!accepted || positionals.length !== (route === "coverage" || route === "flags" ? 1 : 2) ||
    Object.keys(values).some((key) => !accepted.includes(key))) throw new Error(HELP)
  if (route === "coverage") {
    if (values.date !== undefined && !calendarDate(values.date)) throw new Error("Use --date YYYY-MM-DD")
    const options = { date: values.date, maxAgeDays: positiveNumber(values["max-age-days"], "max-age-days"),
      limit: positiveNumber(values.limit, "limit") }
    const result = `${JSON.stringify(catalogCoverage(readCatalog(root), options), null, 2)}\n`
    if (values.out) await Bun.write(values.out, result)
    else process.stdout.write(result)
    return 0
  }
  if (route === "check go-history") {
    const report = await checkGoHistory(readCatalog(root), { fetch }, {
      limit: positiveNumber(values.limit, "limit"), cursor: values.cursor,
    })
    const result = `${JSON.stringify(report, null, 2)}\n`
    if (values.out) await Bun.write(values.out, result)
    else process.stdout.write(result)
    return report.errors.length ? 3 : 0
  }
  if (route === "flags") {
    const records = [...latestFlags(readCatalogFlags(root)).values()].filter(({ state }) => !values.open || state === "open")
    const result = `${JSON.stringify(records, null, 2)}\n`
    if (values.out) await Bun.write(values.out, result)
    else process.stdout.write(result)
    return 0
  }

  if (route === "update digest") {
    const format = values.format ?? "markdown"
    if (format !== "markdown" && format !== "text" && format !== "html") throw new Error("Use --format markdown|text|html")
    if (values.proposals && values.format) throw new Error("Choose --proposals or --format")
    if (values.end !== undefined && !/^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d{1,3})?)?(?:Z|[+-]\d\d:\d\d)$/.test(values.end)) {
      throw new Error("Use --end with an ISO timestamp that includes a UTC offset")
    }
    const { start, end } = digestRange(values.since ?? "24h", values.end === undefined ? Date.now() : Date.parse(values.end))
    const digest = digestLocal(root, start, end)
    const output = values.proposals ? encodeChanges(digestChanges(digest.markdown)) : digest[format]
    if (values.out) await Bun.write(values.out, output)
    else process.stdout.write(output)
    return 0
  }
  if (route === "update signals") {
    const registry = parseSignals(await Bun.file(join(root, "signals.json")).text())
    const stateFile = values.state ? Bun.file(values.state) : undefined
    const state = stateFile && await stateFile.exists() ? parseSignalState(await stateFile.text()) : {}
    const { state: nextState, ...result } = await updateSignals({ catalog: readCatalog(root, "scan"), registry, state,
      id: values.id, limit: positiveNumber(values.limit, "limit") }, { fetch })
    const exit = await writeResult(result, values.out)
    if (values.state) {
      await mkdir(dirname(values.state), { recursive: true })
      const temporary = `${values.state}.${crypto.randomUUID()}.tmp`
      try {
        await Bun.write(temporary, `${JSON.stringify(nextState, null, 2)}\n`)
        await rename(temporary, values.state)
      } finally {
        await unlink(temporary).catch(() => {})
      }
    }
    return exit
  }
  if (route === "update observe" && values.import !== undefined) {
    if (values.state || values.initial || values.implementation) throw new Error(HELP)
    const date = values.date ?? new Date().toISOString().slice(0, 10)
    if (!calendarDate(date)) throw new Error("Use --date YYYY-MM-DD")
    return writeResult(await importLocal(root, values.import, date), values.out)
  }
  if (route === "update observe") {
    if (values.date) throw new Error(HELP)
    const implementation = values.implementation ?? "ts-raw@1"
    if (!values.state || !/^ts-raw@[a-z0-9.-]+$/.test(implementation)) throw new Error(HELP)
    return writeResult(await observeLocal(root, values.state, values.initial ?? false, implementation), values.out)
  }
  const now = new Date().toISOString()
  const date = values.date ?? now.slice(0, 10)
  if (!calendarDate(date)) throw new Error("Use --date YYYY-MM-DD")
  if (command === "apply" && file) {
    const text = await Bun.file(file).text()
    console.log(JSON.stringify(applyJsonl(root, text, { date, dryRun: values["dry-run"] ?? false,
      recordedAt: now.startsWith(date) ? now : undefined }), null, 2))
    return 0
  }
  const { cursor, out } = values
  if (cursor !== undefined) {
    if (command === "update" && !catalogKey(cursor)) throw new Error("Use --cursor with a catalog key")
    if (command === "discover" && !/^\d+$/.test(cursor)) throw new Error("Use --cursor with a nonnegative integer")
  }
  if (route === "classify dev-tools") return writeResult(reviewDevTools({ catalog: readCatalog(root), date }), out)
  if (route === "update dependency-inference") {
    return writeResult(inferencePlan(readCatalog(root), date, readCatalogFlags(root), (path) => {
      try {
        return readFileSync(join(root, path), "utf8")
      } catch (error) {
        if (error instanceof Error && "code" in error && error.code === "ENOENT") return undefined
        throw error
      }
    }), out)
  }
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
  if (route === "discover images") return writeResult(await discoverImages({ catalog: readCatalog(root), date, limit, cursor,
    options: { image: values.image } }, { fetch }), out)
  if (command === "discover" && file === "apps") {
    const store = APP_STORES.find((value) => value === values.store)
    const count = positiveNumber(values.count, "count")
    const additionalStore = ADDITIONAL_APP_STORES.find((value) => value === values.store)
    if (additionalStore) return writeResult(await discoverStoreApps({ catalog: readCatalog(root), date,
      options: { store: additionalStore, count, country: values.country } }, { fetch }), out)
    if (!store) throw new Error("Use --store ios|mas|play|winget")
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
