import { lstatSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { parseFlags } from "./flags"

export function readCatalogFlags(root: string) {
  const path = join(root, "flags.jsonl")
  const stat = lstatSync(path, { throwIfNoEntry: false })
  if (!stat) return []
  if (!stat.isFile()) throw new Error("flags.jsonl must be a regular file")
  return parseFlags(readFileSync(path, "utf8"))
}
