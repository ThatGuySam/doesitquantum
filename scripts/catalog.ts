import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { parseSignals, signalKey } from "../packages/updater/src/core/signal-registry"
import { publicEntry } from "./as-of"
import { readCatalogFlags } from "./catalog-flags"
import { entryEndpointObservations, readEndpointObservations } from "./catalog-observations"
import { dependencyIndex } from "./dependencies"
import { duplicateDisplayNameProblems, duplicateMatches, duplicateProblems } from "./duplicates"
import { checkChangelog } from "./changelog"
import { openFlags } from "./flags"
import { mergeProducts } from "./merge"
import { loadMarkdownCatalog } from "./markdown"
import { readReadmeInput } from "./readme-input"
import { generateCatalogDocs, GENERATED_CATALOG_PAGE } from "./readme"

const root = join(import.meta.dir, "..")
const [command, ...args] = process.argv.slice(2)

try {
  const merge = command === "duplicates:fix"
  if (!["validate", "convert", "duplicates:audit", "duplicates:fix", "readme:apply", "readme:check"].includes(command ?? "") ||
    (merge ? args.length !== 2 || !["--dry-run", "--apply"].includes(args[0] ?? "") :
      args.some((arg) => arg !== "--strict-quotes" && !(command === "validate" && arg === "--report-green-evidence")))) {
    throw new Error("Usage: bun scripts/catalog.ts validate|convert|duplicates:audit|readme:apply|readme:check [--strict-quotes]\n       bun scripts/catalog.ts validate --report-green-evidence\n       bun scripts/catalog.ts duplicates:fix --dry-run|--apply PLAN.json")
  }
  const { items, problems, warnings } = loadMarkdownCatalog(root, {
    strictQuotes: args.includes("--strict-quotes"),
    reportGreenEvidence: args.includes("--report-green-evidence"),
  })
  for (const warning of warnings) console.warn(`Warning: ${warning}`)
  if (problems.length) throw new Error(problems.join("\n"))
  const signalPath = join(root, "signals.json")
  if (existsSync(signalPath)) {
    const keys = new Set(items.map(({ entry }) => `${entry.ecosystem}/${entry.id}`))
    for (const signal of parseSignals(readFileSync(signalPath, "utf8"))) {
      for (const target of signal.entries) {
        if (!keys.has(signalKey(target))) throw new Error(`signals.json: ${signal.id} refers to missing ${signalKey(target)}`)
      }
    }
  }
  const flags = openFlags(readCatalogFlags(root))
  if (command === "duplicates:audit") {
    console.log(JSON.stringify(duplicateMatches(items), null, 2))
  } else if (merge) {
    console.log(JSON.stringify(mergeProducts(root, items, args[1] ?? "", args[0] === "--apply"), null, 2))
  } else if (command === "convert") {
    const byKey = dependencyIndex(items.map(({ entry }) => entry))
    const observations = readEndpointObservations(root, new Date().toISOString().slice(0, 10))
    console.log(JSON.stringify(items.map(({ entry }) => {
      const tls = entryEndpointObservations(entry, observations)
      return { ...publicEntry(entry, byKey, flags), ...(tls.length ? { tls_observations: tls } : {}) }
    }), null, 2))
  } else {
    const older = items.filter(({ entry }) => entry.schema_version !== 3)
    if (older.length) throw new Error(older.map(({ path }) => `${path}: use schema_version 3`).join("\n"))
    const duplicates = [...duplicateDisplayNameProblems(items), ...duplicateProblems(root, items)]
    if (duplicates.length) throw new Error(duplicates.join("\n"))
    checkChangelog(root, items, process.env.CATALOG_BASE_SHA)
    if (command !== "validate") {
      const readme = readFileSync(join(root, "README.md"), "utf8")
      const expected = generateCatalogDocs(readme, items, flags, readReadmeInput(root))
      const directory = "docs/catalog"
      const outdated: string[] = []
      for (const [path, content] of expected) {
        const fullPath = join(root, path)
        if (existsSync(fullPath) && readFileSync(fullPath, "utf8") === content) continue
        outdated.push(path)
        if (command === "readme:apply") {
          mkdirSync(dirname(fullPath), { recursive: true })
          writeFileSync(fullPath, content)
        }
      }
      const fullDirectory = join(root, directory)
      if (existsSync(fullDirectory)) {
        for (const file of readdirSync(fullDirectory, { withFileTypes: true })) {
          const path = `${directory}/${file.name}`
          if (!file.isFile() || !file.name.endsWith(".md") || expected.has(path)) continue
          const fullPath = join(root, path)
          if (!readFileSync(fullPath, "utf8").startsWith(GENERATED_CATALOG_PAGE)) continue
          outdated.push(path)
          if (command === "readme:apply") unlinkSync(fullPath)
        }
      }
      if (command === "readme:check" && outdated.length) {
        throw new Error(`Generated catalog files are out of date (${outdated.join(", ")}). Run bun run readme:apply.`)
      }
    }
    console.log(`Validated ${items.length} catalog entries.`)
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
}
