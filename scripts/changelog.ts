import { execFileSync } from "node:child_process"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { type CatalogItem, entryKey, parseEntryFields } from "./markdown"
import { parseChangelog } from "./changes"
import type { Entry } from "./schema"

const parts = ["key_exchange", "signatures"] as const
export function checkStatusChanges(previous: Entry[], next: Entry[], appended: Record<string, unknown>[]) {
  const byKey = new Map(previous.map((entry) => [entryKey(entry), entry]))
  const problems: string[] = []
  for (const entry of next) {
    const before = byKey.get(entryKey(entry))
    if (!before) continue
    for (const capability of parts) {
      const from = before[capability].status
      const to = entry[capability].status
      if (from === to) continue
      if (!appended.some((row) => row["type"] === "status" && row["id"] === entry.id &&
        row["ecosystem"] === entry.ecosystem && row["capability"] === capability &&
        row["from"] === from && row["to"] === to)) {
        problems.push(`${entryKey(entry)} ${capability}: append a changelog line for ${from} to ${to}`)
      }
    }
  }
  return problems
}

export function checkChangelog(root: string, items: CatalogItem[], base?: string) {
  const path = join(root, "changelog.jsonl")
  const text = readFileSync(path, "utf8")
  const nextLog = parseChangelog(text)
  if (base === undefined) return
  if (!/^[a-f0-9]{40}$/.test(base)) throw new Error("CATALOG_BASE_SHA must be a full commit SHA")
  const git = (...args: string[]) => execFileSync("git", args, { cwd: root, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 })
  const previousText = git("show", `${base}:changelog.jsonl`)
  if (!text.startsWith(previousText)) throw new Error("changelog.jsonl is append-only")
  const oldLog = parseChangelog(previousText)
  const files = git("ls-tree", "-rz", "--name-only", base, "--", "catalog/").split("\0").filter(Boolean)
  const previous = files.map((file) => parseEntryFields(git("show", `${base}:${file}`)).entry)
  const problems = checkStatusChanges(previous, items.map(({ entry }) => entry), nextLog.slice(oldLog.length))
  if (problems.length) throw new Error(problems.join("\n"))
}
