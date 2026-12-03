import { type CatalogItem, entryKey } from "./markdown"
import { type Capability, type Entry, STATUS_LABELS } from "./schema"

const START = "<!-- BEGIN GENERATED CATALOG -->"
const END = "<!-- END GENERATED CATALOG -->"
const compare = new Intl.Collator("en").compare
const KIND_LABELS: Record<Entry["kind"], string> = {
  app: "Apps",
  "cloud-service": "Cloud services",
  os: "Operating systems",
  package: "Packages",
  protocol: "Protocols",
  runtime: "Runtimes",
  server: "Servers",
  software: "Software",
}

function text(value: string): string {
  return value
    .replace(/\s+/g, " ")
    .replace(/[!"#&'()*+<>[\]_`\\|]/g, (char) => `&#${char.charCodeAt(0)};`)
}

function status({ status, since_version }: Capability): string {
  return since_version
    ? `${STATUS_LABELS[status]} since ${text(since_version)}`
    : STATUS_LABELS[status]
}

function urlPath(path: string): string {
  return path.split("/").map(encodeURIComponent).join("/")
}

function list(items: CatalogItem[]): string[] {
  return items
    .toSorted((a, b) => compare(a.entry.name, b.entry.name) || compare(a.path, b.path))
    .map(({ entry, path }) => {
      const site = `https://doesitquantum.com/${urlPath(entryKey(entry))}/`
      return `- **${text(entry.name)}** · Key exchange: ${status(entry.key_exchange)} · Signatures: ${status(entry.signatures)} · Verified ${entry.last_verified} · [Entry](${urlPath(path)}) · [Site](${site})`
    })
}

export function generateReadme(readme: string, items: CatalogItem[]): string {
  const start = readme.indexOf(START)
  const end = readme.indexOf(END)
  if (
    start < 0 ||
    end < start ||
    readme.lastIndexOf(START) !== start ||
    readme.lastIndexOf(END) !== end
  ) {
    throw new Error("README must contain one ordered pair of generated catalog markers")
  }
  const byKey = new Map(items.map(({ entry }) => [entryKey(entry), entry.name]))
  const byId = new Map(items.map(({ entry }) => [entry.id, entry.name]))
  const groups = Map.groupBy(items, ({ entry }) => KIND_LABELS[entry.kind])
  const lines: string[] = []
  for (const [kind, group] of [...groups].toSorted(([a], [b]) => compare(a, b))) {
    lines.push(`### ${kind}`, "")
    const providers = Map.groupBy(group, ({ entry }) =>
      entry.parent === null
        ? ""
        : (byKey.get(`${entry.ecosystem}/${entry.parent}`) ??
          byId.get(entry.parent) ??
          entry.parent),
    )
    for (const [provider, entries] of [...providers].toSorted(([a], [b]) => compare(a, b))) {
      if (provider) lines.push(`#### ${text(provider)}`, "")
      lines.push(...list(entries), "")
    }
  }
  return `${readme.slice(0, start + START.length)}\n\n${lines.join("\n")}\n${readme.slice(end)}`
}
