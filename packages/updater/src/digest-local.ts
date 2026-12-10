import { execFileSync } from "node:child_process"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { scoreImportance } from "../../../scripts/importance"
import { readReadmeInput } from "../../../scripts/readme-input"
import { generateDigest } from "./core/digest"
import { readCatalog } from "./local"

function publicationTimes(root: string): Map<string, number> {
  const times = new Map<string, number>()
  if (!existsSync(join(root, ".git"))) return times
  const patch = execFileSync("git", ["log", "--reverse", "--format=%x1e%cI", "--patch", "--no-ext-diff",
    "--no-color", "--no-renames", "--", "changelog.jsonl", "flags.jsonl"], { cwd: root, encoding: "utf8", maxBuffer: 20 * 1024 * 1024 })
  let time = NaN
  for (const line of patch.split("\n")) {
    if (line.startsWith("\u001e")) time = Date.parse(line.slice(1))
    if (line.startsWith("+{") && Number.isFinite(time) && !times.has(line.slice(1))) times.set(line.slice(1), time)
  }
  return times
}

export function digestLocal(root: string, start: number, end: number) {
  const catalog = readCatalog(root)
  const observations = join(root, "observations", "tls")
  return generateDigest({
    changelog: readFileSync(join(root, "changelog.jsonl"), "utf8"),
    flags: existsSync(join(root, "flags.jsonl")) ? readFileSync(join(root, "flags.jsonl"), "utf8") : "",
    observations: (existsSync(observations) ? readdirSync(observations, { withFileTypes: true }) : [])
      .filter((file) => file.isFile() && file.name.endsWith(".jsonl"))
      .map((file) => readFileSync(join(observations, file.name), "utf8")),
    catalog,
    scores: new Map([...scoreImportance(catalog.map(({ entry }) => entry), readReadmeInput(root))]
      .map(([key, { score }]) => [key, score])),
    published: publicationTimes(root),
    start,
    end,
  })
}
