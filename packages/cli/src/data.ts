import { existsSync } from "node:fs"
import { join } from "node:path"
import { readCatalogFlags } from "../../../scripts/catalog-flags"
import { openFlags } from "../../../scripts/flags"

const ROOT = join(import.meta.dir, "../../..")

/** Use the same Markdown reader and validation as the repository. */
export async function loadEntries() {
  // Keep direct invocations from another working directory offline too.
  if (!existsSync(join(ROOT, "node_modules/yaml/package.json"))) {
    throw new Error("Run bun install --frozen-lockfile --ignore-scripts from the repository root.")
  }
  const { loadMarkdownCatalog } = await import("../../../scripts/markdown")
  const { items, problems, warnings } = loadMarkdownCatalog(ROOT)
  return { entries: items.map(({ entry }) => entry), problems, warnings, flags: openFlags(readCatalogFlags(ROOT)) }
}
