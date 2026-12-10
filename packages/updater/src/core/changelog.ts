import { parseChangelog } from "../../../../scripts/changes"
import type { Entry } from "../../../../scripts/schema"
import { compareText, type ChangelogNote } from "./types"

type ChangelogLine = ChangelogNote & { date: string; ecosystem: string; id: string; method?: string }

export function changelogLine(date: string, entry: Entry, note: ChangelogNote, method?: string): ChangelogLine {
  const { ecosystem, id } = entry
  const { type, summary } = note
  if (type === "status") return { date, type, ecosystem, id, summary, capability: note.capability, from: note.from, to: note.to, method }
  return { date, type, ecosystem, id, summary }
}

function lineKey({ date, type, ecosystem, id, summary, capability }: Pick<ChangelogLine, "date" | "ecosystem" | "id" | "summary"> & { type: string; capability?: unknown }): string {
  return JSON.stringify([date, type, ecosystem, id, summary, capability])
}

export function appendChangelog(text: string, lines: ChangelogLine[]): string {
  const existing = text === "" ? [] : parseChangelog(text)
  const known = new Set(existing.map(lineKey))
  const additions: string[] = []
  for (const line of lines.toSorted((a, b) => compareText(lineKey(a), lineKey(b)))) {
    const key = lineKey(line)
    if (known.has(key)) continue
    additions.push(`${JSON.stringify(line)}\n`)
    known.add(key)
  }
  return text + additions.join("")
}
