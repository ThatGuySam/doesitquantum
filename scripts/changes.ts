import { isRecord, isStatus } from "./schema"

const types = new Set(["added", "status", "corrected", "removed"])

export function parseChangelog(text: string) {
  if (!text.endsWith("\n")) throw new Error("changelog.jsonl must end with a newline")
  return text
    .trimEnd()
    .split("\n")
    .map((line, index) => {
      const path = `changelog.jsonl:${index + 1}`
      let value: unknown
      try {
        value = JSON.parse(line)
      } catch {
        throw new Error(`${path}: expected JSON`)
      }
      if (!isRecord(value)) throw new Error(`${path}: expected a change object`)
      const { date, type, id, ecosystem, summary, capability, from, to } = value
      if (
        typeof date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        typeof type !== "string" ||
        !types.has(type) ||
        typeof id !== "string" ||
        typeof ecosystem !== "string" ||
        typeof summary !== "string" ||
        !summary.trim()
      ) {
        throw new Error(`${path}: expected date, type, ecosystem, id and summary`)
      }
      if (
        type === "status" &&
        ((capability !== "key_exchange" && capability !== "signatures") ||
          !isStatus(from) ||
          !isStatus(to) ||
          from === to ||
          !id ||
          !ecosystem ||
          id === "*" ||
          ecosystem === "*")
      ) {
        throw new Error(
          `${path}: a status line needs an entry, capability and different from/to statuses`,
        )
      }
      return { date, type, id, ecosystem, summary, capability, from, to }
    })
}
