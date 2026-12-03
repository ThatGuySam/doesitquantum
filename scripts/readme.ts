import { assessEntry } from "../packages/cli/src/verdict"
import { type CatalogItem, entryKey } from "./markdown"
import { type Capability, isStatus, type Status, STATUS_LABELS } from "./schema"

const START = "<!-- BEGIN GENERATED CATALOG -->"
const END = "<!-- END GENERATED CATALOG -->"
const compare = new Intl.Collator("en").compare

const ECOSYSTEMS = new Map([
  ["cloud", "Cloud"],
  ["crypto", "Cryptocurrency"],
  ["crates", "Rust (crates.io)"],
  ["go", "Go"],
  ["messaging", "Messaging"],
  ["npm", "npm"],
  ["os", "Operating systems"],
  ["protocol", "Protocols"],
  ["pypi", "Python (PyPI)"],
  ["rubygems", "RubyGems"],
  ["runtime", "Runtimes"],
  ["server", "Servers"],
  ["tool", "Tools and libraries"],
  ["vpn", "VPNs"],
  ["web", "Websites"],
])

const EMOJI: Record<Status, string> = {
  "pq-default": "✅",
  "pq-opt-in": "🔶",
  "not-pq": "❌",
  "needs-info": "🟠",
  unknown: "❓",
  "not-applicable": "➖",
}

function text(value: string): string {
  return value
    .replace(/\s+/g, " ")
    .replace(/[!"#&'()*+<>[\]_\x60\\|]/g, (char) => `&#${char.charCodeAt(0)};`)
}

function statusLabel(capability: Capability, status: Status): string {
  const name = STATUS_LABELS[status]
  return capability.since_version && status === capability.status
    ? `${name} since ${text(capability.since_version)}`
    : name
}

function urlPath(path: string): string {
  return path.split("/").map(encodeURIComponent).join("/")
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
  const keyExchangeCounts = new Map<Status, number>()
  const signatureCounts = new Map<Status, number>()
  const rows = items.map(({ entry, path }) => {
    const parent = entry.parent === null
      ? undefined
      : (byKey.get(`${entry.ecosystem}/${entry.parent}`) ?? byId.get(entry.parent))
    const { keyExchange, signatures } = assessEntry(entry, entry.vendor ?? parent ?? entry.name)
    keyExchangeCounts.set(keyExchange.status, (keyExchangeCounts.get(keyExchange.status) ?? 0) + 1)
    signatureCounts.set(signatures.status, (signatureCounts.get(signatures.status) ?? 0) + 1)
    const site = `https://doesitquantum.com/${urlPath(entryKey(entry))}/`
    const row = `- **[${text(entry.name)}](${site})** · Key exchange: ${EMOJI[keyExchange.status]} ${statusLabel(entry.key_exchange, keyExchange.status)} · Signatures: ${statusLabel(entry.signatures, signatures.status)} · [Entry](${urlPath(path)})`
    return { name: entry.name, ecosystem: entry.ecosystem, parent: parent ?? "", row, path }
  })

  const groups = Map.groupBy(rows, ({ ecosystem }) => ECOSYSTEMS.get(ecosystem) ?? ecosystem)
  const lines = [
    `**${items.length} entries across ${groups.size} ecosystems.**`,
    "",
    "The icon in each row marks key exchange. The table shows counts for both capabilities.",
    "",
    "| Status | Key exchange | Signatures |",
    "| --- | ---: | ---: |",
  ]
  for (const status of Object.keys(STATUS_LABELS).filter(isStatus)) {
    lines.push(`| ${EMOJI[status]} ${STATUS_LABELS[status]} | ${keyExchangeCounts.get(status) ?? 0} | ${signatureCounts.get(status) ?? 0} |`)
  }
  lines.push("")

  for (const [ecosystem, group] of [...groups].toSorted(([a], [b]) => compare(a, b))) {
    lines.push(`### ${text(ecosystem)}`, "")
    const providers = Map.groupBy(group, ({ parent }) => parent)
    for (const [provider, entries] of [...providers].toSorted(([a], [b]) => compare(a, b))) {
      if (provider) lines.push(`#### ${text(provider)}`, "")
      for (const { row } of entries.toSorted((a, b) => compare(a.name, b.name) || compare(a.path, b.path))) {
        lines.push(row)
      }
      lines.push("")
    }
  }
  return `${readme.slice(0, start + START.length)}\n\n${lines.join("\n")}\n${readme.slice(end)}`
}
