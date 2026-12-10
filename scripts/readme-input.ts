import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { parseChangelog } from "./changes"
import type { Criticality, RankingSnapshot } from "./importance"

export function readReadmeInput(root: string) {
  const lists = join(root, "lists")
  const snapshots: RankingSnapshot[] = []
  if (existsSync(lists)) {
    const files = new Bun.Glob("{registries,app-store,play,winget}/**/????-??-??.json").scanSync(lists)
    for (const path of files) {
      const { items } = JSON.parse(readFileSync(join(lists, path), "utf8"))
      if (!Array.isArray(items)) throw new Error(`lists/${path}: expected ranking items`)
      snapshots.push({ path, items })
    }
  }
  const path = join(lists, "criticality.json")
  const criticality = existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) as Criticality[] : []
  const changes = parseChangelog(readFileSync(join(root, "changelog.jsonl"), "utf8"))
  return { snapshots, criticality, changes }
}
