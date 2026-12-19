import { execFileSync } from "node:child_process"
import { assessEntry } from "../packages/cli/src/verdict"
import { type CatalogItem, parseEntryFields } from "./markdown"

export function statusChanged(root: string, item: CatalogItem, revision = "HEAD"): string {
  const git = (...args: string[]) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 })
  const log = git("log", "--first-parent", "--format=%H %cs", revision, "--", item.path)
  const current = assessEntry(item.entry).overallStatus
  let changed: string | undefined
  for (const row of log.trim().split("\n").filter(Boolean)) {
    const [commit, day] = row.split(" ")
    let snapshot: string
    try {
      snapshot = git("show", `${commit}:${item.path}`)
    } catch {
      break
    }
    const { entry } = parseEntryFields(snapshot)
    if (assessEntry(entry).overallStatus !== current) break
    changed = day
  }
  if (!changed) throw new Error(`No matching historical status for ${item.path}`)
  return changed
}
