import { readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { publicEntry } from "./as-of"
import { duplicateMatches, duplicateProblems } from "./duplicates"
import { checkChangelog } from "./changelog"
import { mergeProducts } from "./merge"
import { loadMarkdownCatalog } from "./markdown"
import { generateReadme } from "./readme"

const root = join(import.meta.dir, "..")
const [command, ...args] = process.argv.slice(2)

try {
  const merge = command === "duplicates:fix"
  if (!["validate", "convert", "duplicates:audit", "duplicates:fix", "readme:apply", "readme:check"].includes(command ?? "") ||
    (merge ? args.length !== 2 || !["--dry-run", "--apply"].includes(args[0] ?? "") :
      args.some((arg) => arg !== "--strict-quotes"))) {
    throw new Error("Usage: bun scripts/catalog.ts validate|convert|duplicates:audit|readme:apply|readme:check [--strict-quotes]\n       bun scripts/catalog.ts duplicates:fix --dry-run|--apply PLAN.json")
  }
  const { items, problems, warnings } = loadMarkdownCatalog(root, {
    strictQuotes: args.includes("--strict-quotes"),
  })
  for (const warning of warnings) console.warn(`Warning: ${warning}`)
  if (problems.length) throw new Error(problems.join("\n"))
  if (command === "duplicates:audit") {
    console.log(JSON.stringify(duplicateMatches(items), null, 2))
  } else if (merge) {
    console.log(JSON.stringify(mergeProducts(root, items, args[1] ?? "", args[0] === "--apply"), null, 2))
  } else if (command === "convert") {
    console.log(JSON.stringify(items.map(({ entry }) => publicEntry(entry)), null, 2))
  } else {
    const older = items.filter(({ entry }) => entry.schema_version !== 3)
    if (older.length) throw new Error(older.map(({ path }) => `${path}: use schema_version 3`).join("\n"))
    const duplicates = duplicateProblems(root, items)
    if (duplicates.length) throw new Error(duplicates.join("\n"))
    checkChangelog(root, items, process.env.CATALOG_BASE_SHA)
    if (command !== "validate") {
      const path = join(root, "README.md")
      const readme = readFileSync(path, "utf8")
      const expected = generateReadme(readme, items)
      if (command === "readme:apply" && readme !== expected) writeFileSync(path, expected)
      if (command === "readme:check" && readme !== expected) {
        throw new Error("README is out of date. Run bun run readme:apply.")
      }
    }
    console.log(`Validated ${items.length} catalog entries.`)
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
}
