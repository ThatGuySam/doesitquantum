import { assessEntry } from "../packages/cli/src/verdict"
import { as_of } from "./as-of"
import { assessCells, CELL_ROLES, cellLabel } from "./assessment"
import { type CatalogItem, entryKey, renderListCredit } from "./markdown"
import { officialSources } from "./readme-sources"
import { type Capability, type Entry, isStatus, type Status, STATUS_LABELS } from "./schema"

const START = "<!-- BEGIN GENERATED CATALOG -->"
const END = "<!-- END GENERATED CATALOG -->"
const MAX_README_BYTES = 500 * 1024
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
  ["standard", "Algorithms and standards"],
  ["tool", "Tools and libraries"],
  ["vpn", "VPNs"],
  ["web", "Websites"],
])

type HeadlineStatus = Status | "partly"

const EMOJI: Record<HeadlineStatus, string> = {
  "pq-default": "✅",
  "pq-opt-in": "🔶",
  "not-pq": "❌",
  "needs-info": "🟠",
  unknown: "❓",
  "not-applicable": "➖",
  partly: "🟡",
}

function text(value: string): string {
  return value
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[!"#&'()*+<>[\]_\x60\\|~]/g, (char) => `&#${char.charCodeAt(0)};`)
}

function statusLabel(capability: Capability, status: Status): string {
  const name = STATUS_LABELS[status].toLowerCase()
  return capability.since_version && status === capability.status
    ? `${name} since ${text(capability.since_version)}`
    : name
}

function urlPath(path: string): string {
  return path.split("/").map(encodeURIComponent).join("/")
}

function assessCatalog(items: CatalogItem[]) {
  const byKey = new Map(items.map(({ entry }) => [entryKey(entry), entry]))
  const byId = Map.groupBy(items, ({ entry }) => entry.id)
  return items.map((item) => {
    const { entry } = item
    const candidates = entry.parent === null ? [] : (byId.get(entry.parent) ?? [])
    const parent = entry.parent === null
      ? undefined
      : (byKey.get(`${entry.ecosystem}/${entry.parent}`) ??
        (candidates.length === 1 ? candidates[0]?.entry : undefined))
    const { keyExchange, signatures, overallStatus } = assessEntry(entry, entry.vendor ?? parent?.name ?? entry.name)
    return { ...item, parent, keyExchange, signatures, headline: overallStatus }
  })
}

function providerAnswer(products: ReturnType<typeof assessCatalog>): {
  status: HeadlineStatus
  phrase: string
} {
  const count = products.filter(({ headline }) => headline === "pq-default").length
  const total = products.length
  const coverage = `${count} of ${total} products`
  if (count === total) return { status: "pq-default", phrase: `Yes · ${coverage} post-quantum by default` }
  if (count === 0) return { status: "not-pq", phrase: `Not yet · ${coverage} post-quantum by default` }
  return { status: "partly", phrase: `Partly · ${coverage} post-quantum by default` }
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

  const assessments = assessCatalog(items)
  const listedOnly = assessments.filter(({ entry }) => entry.applicability?.value === "not-applicable")
  const excluded = new Set(listedOnly.flatMap(({ entry }) => [entryKey(entry), ...(entry.aliases ?? [])]))
  const counted = assessments.filter(({ entry }) => !excluded.has(entryKey(entry)))
  const countedEcosystems = new Set(counted.map(({ entry }) => entry.ecosystem)).size
  const productsByParent = Map.groupBy(counted, ({ parent }) => parent)
  const headlineCounts = new Map<HeadlineStatus, number>()
  const keyExchangeCounts = new Map<Status, number>()
  const signatureCounts = new Map<Status, number>()
  const rows = assessments.map(({ entry, path, parent, keyExchange, signatures, headline }) => {
    const products = productsByParent.get(entry)?.filter(({ headline }) => headline !== "not-applicable")
    const provider = entry.kind === "cloud-service" && products?.length ? providerAnswer(products) : undefined
    const status = provider?.status ?? headline
    if (!excluded.has(entryKey(entry))) {
      headlineCounts.set(status, (headlineCounts.get(status) ?? 0) + 1)
      keyExchangeCounts.set(keyExchange.status, (keyExchangeCounts.get(keyExchange.status) ?? 0) + 1)
      signatureCounts.set(signatures.status, (signatureCounts.get(signatures.status) ?? 0) + 1)
    }
    const site = `https://doesitquantum.com/${urlPath(entryKey(entry))}/`
    const isAlgorithm = entry.kind === "algorithm"
    const keyPhrase = `Key exchange: ${statusLabel(entry.key_exchange, keyExchange.status)}`
    const signaturePhrase = provider
      ? "📋 Signatures: see products"
      : `${EMOJI[signatures.status]} Signatures: ${statusLabel(entry.signatures, signatures.status)}`
    const links = officialSources(entry, parent).map(
      ({ title, url }) => `[${text(title)}](<${url.replaceAll("&", "&amp;")}>)`,
    )
    const { scope_id, label, cells } = assessCells(entry, excluded)
    const states = CELL_ROLES.map((role) => cellLabel(role, cells[role].status))
    const roles = scope_id || entry.dependency_assessment
      ? `${text(label)} · ${states[0]} / ${states[1]} / [${states[2]}](${site}#dependencies)`
      : states[0] === "N/A" ? "Roles N/A" : "[Roles unknown](" + site + "#dependencies)"
    const row = [
      `- ${EMOJI[status]} **[${text(entry.name)}](${site})**`,
      ...(entry.description ? [text(entry.description)] : []),
      ...(isAlgorithm
        ? [text(entry.summary), text((entry.key_exchange.status === "not-applicable" ? entry.signatures : entry.key_exchange).note)]
        : [
            ...(entry.schema_version === 3 ? [`As of ${text(as_of(entry).version ?? "unknown")}`] : []),
            provider?.phrase ?? keyPhrase,
            signaturePhrase,
            roles,
          ]),
      ...(entry.applicability?.value === "not-applicable" ? [text(entry.applicability.reason)] : []),
      ...links,
      ...Object.values(entry.list_credits ?? {}).map(renderListCredit),
      `[Entry](${urlPath(path)})`,
    ].join(" · ")
    return { entry, parent, row, path }
  })

  const groups = Map.groupBy(rows, ({ entry }) => entry.ecosystem)
  const lines = [
    `**${counted.length} counted entries across ${countedEcosystems} ecosystems.** ${listedOnly.length} listed but not counted.`,
    "",
    "The first icon marks the headline answer. The answer follows key exchange, signatures for signing-only products, or runtime dependencies for products that inherit their status. Cloud provider headlines count applicable products that are post-quantum by default. 📋 See products for signature status.",
    "",
    "The counts cover applicable results. Rows within each group list counted entries first, then use the status-change date.",
    "",
    "Scoped roles are listed in Client / Server / Dependencies order. The third result links to the dependency evidence.",
    "",
    "| Status | Headline | Key exchange | Signatures |",
    "| --- | ---: | ---: | ---: |",
  ]
  for (const status of Object.keys(STATUS_LABELS).filter(isStatus).filter((status) => status !== "not-applicable")) {
    lines.push(`| ${EMOJI[status]} ${STATUS_LABELS[status]} | ${headlineCounts.get(status) ?? 0} | ${keyExchangeCounts.get(status) ?? 0} | ${signatureCounts.get(status) ?? 0} |`)
  }
  lines.push(`| ${EMOJI.partly} Partly | ${headlineCounts.get("partly") ?? 0} | — | — |`)
  lines.push("")

  const ecosystemName = (ecosystem: string) => ECOSYSTEMS.get(ecosystem) ?? ecosystem
  const parentName = (entry: Entry | undefined) => entry?.name ?? ""
  for (const [ecosystem, group] of [...groups].toSorted(([a], [b]) => compare(ecosystemName(a), ecosystemName(b)))) {
    lines.push(`### ${text(ecosystemName(ecosystem))}`, "")
    const providers = Map.groupBy(group, ({ parent }) => parent)
    for (const [provider, entries] of [...providers].toSorted(([a], [b]) => compare(parentName(a), parentName(b)))) {
      if (provider) lines.push(`#### ${text(provider.name)}`, "")
      for (const { row } of entries.toSorted((a, b) => Number(excluded.has(entryKey(a.entry))) - Number(excluded.has(entryKey(b.entry))) ||
        (b.entry.status_changed ?? "").localeCompare(a.entry.status_changed ?? "") ||
        compare(a.entry.name, b.entry.name) || compare(a.path, b.path))) {
        lines.push(row)
      }
      lines.push("")
    }
  }
  const rendered = `${readme.slice(0, start + START.length)}\n\n${lines.join("\n")}\n${readme.slice(end)}`
  if (Buffer.byteLength(rendered) > MAX_README_BYTES) {
    throw new Error("Generated README exceeds GitHub's 500 KiB limit. Split the catalog by ecosystem.")
  }
  return rendered
}
