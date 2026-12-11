import { entryKey } from "../../../../scripts/entry-text"
import { isAppEcosystem } from "../../../../scripts/identity"
import type { Platform } from "../../../../scripts/platforms"
import { dependencyPhase, type DirectDependency } from "../../../../scripts/product"
import type { Entry, Source } from "../../../../scripts/schema"
import type { DependencyReceipt } from "./commands/dependency-inference"

const providers = new Map<Platform, string>([
  ["android", "tool/conscrypt"],
  ["ios", "tool/network-framework"],
  ["ipados", "tool/network-framework"],
  ["macos", "tool/network-framework"],
  ["windows", "tool/schannel"],
])

const bundledStacks = [
  { name: /\bcronet\b/i, targets: ["tool/cronet"] },
  { name: /\bboringssl\b/i, targets: ["tool/boringssl"] },
  { name: /\b(?:chromium|electron|chrome|webview2)\b/i,
    targets: ["tool/chromium", "tool/electron", "tool/chrome", "tool/edge-webview2"] },
  { name: /\bcrypto\/tls\b|\bgo tls\b/i, targets: ["go/crypto/tls", "runtime/go-crypto-tls", "tool/go-crypto-tls"] },
  { name: /\brustls\b/i, targets: ["crates/rustls", "crates/tokio-rustls", "tool/rustls", "tool/rustls-ring"] },
  { name: /\bopenssl\b/i, targets: ["tool/openssl"] },
  { name: /\bmbedtls\b/i, targets: ["tool/mbedtls"] },
  { name: /\bwolfssl\b/i, targets: ["tool/wolfssl"] },
]

// These existing catalog excerpts cover the provider or a vendor-wide rollout,
// roadmap, or service deployment. They do not report the listed app's TLS behavior.
const backgroundQuotes = new Set([
  "provide the Android TLS implementation",
  "Anthropic and OpenAI are aggressively bringing forward the migration of our own systems",
  "OpenAI and Anthropic are aggressively bringing forward the migration of our own systems",
  "We are working to support organizations and governments in implementing this change across the internet.",
  "we are acting on this shift by bringing our quantum-safe timeline forward",
  "we previewed PQC capabilities for Windows Insiders and Linux",
  "we have already begun deploying and rolling out post-quantum encryption across our internal infrastructure",
  "For our deployment, we have chosen Kyber with X25519 in a hybrid setting.",
  "Google protects data in transit with post-quantum cryptography across the full journey for users and customers",
  "preparation for post-quantum encryption standards designed to withstand future advances in computing",
])

export function isPlatformTlsBackground(source: Source) {
  const text = source.quote ?? source.title
  return backgroundQuotes.has(text) ||
    (!/post.quantum|quantum.safe|kyber|ml.kem|key exchange|key agreement|key establishment|ecdh|x25519|p-256|kem\b/i.test(text) &&
      bundledStacks.some(({ name }) => mainStack(text, name)))
}

function runtimeEdge(edge: DirectDependency) {
  return dependencyPhase(edge) !== "build" && edge.relationship !== "component" && edge.relationship !== "fallback"
}

function mainStack(text: string, name: RegExp) {
  return text.split(/(?<=[.!?])\s+/).some((sentence) => name.test(sentence) &&
    /\b(?:bundl\w*|ships? with|packag\w*|embedd\w*|uses?|handles?|powers?|backs?|via|handled by)\b/i.test(sentence) &&
    /\b(?:tls|https|network(?:ing)?|traffic|transport|stack)\b/i.test(sentence) &&
    !/\b(?:may|might|possible|optional|fallback|unverified|does not|only for)\b/i.test(sentence))
}

export function platformTlsReceipt(entry: Entry, routes: ReadonlyMap<string, Entry>, priorSources: Source[]) {
  if (entry.kind !== "app" || (!isAppEcosystem(entry.ecosystem) && entry.ecosystem !== "windows-apps")) return
  const fallbackPlatform = entry.ecosystem === "android-apps" ? "android" :
    entry.ecosystem === "ios-apps" ? "ios" : entry.ecosystem === "windows-apps" ? "windows" : undefined
  const platforms = [...new Set<Platform>(entry.distributions?.map(({ platform }) => platform) ??
    (fallbackPlatform ? [fallbackPlatform] : []))]
  const release = entry.versions?.find(({ version }) => version === entry.latest_known_version)
  const dependencies = [...(release?.dependencies ?? []), ...(entry.dependencies ?? [])].filter(runtimeEdge)
  const providerPaths = dependencies.flatMap((edge) => {
    const supplier = routes.get(edge.target)
    const platform = platforms.find((platform) => providers.get(platform) === (supplier && entryKey(supplier)))
    if (!supplier || !platform) return []
    if (edge.relationship === "context" &&
      !/\b(?:platform|system)\b.*\b(?:provider|tls|jsse|networking)\b/i.test(edge.scope ?? "")) return []
    if (/\b(?:signaling|fallback|historical|compatibility only)\b/i.test(edge.scope ?? "")) return []
    return [{ edge, supplier, platform }]
  })
  const platformPath = providerPaths[0]
  if (!platformPath || providerPaths.some(({ supplier }) => supplier !== platformPath.supplier)) return
  const { platform } = platformPath
  const sources = [...priorSources, ...(release?.key_exchange.sources ?? []), ...(entry.scope_sources ?? []),
    ...(release?.scope_sources ?? []), ...(entry.statements ?? []), ...(release?.statements ?? [])]
    .filter((source) => !source.platforms?.length || source.platforms.includes(platform))
  const descriptions = [entry.description, entry.summary, entry.key_exchange.inference ? undefined : entry.key_exchange.note,
    release?.summary, release?.key_exchange.note]
  const scope = entry.scopes?.find(({ id }) => id === entry.headline_scope)
  const bundled = bundledStacks.flatMap(({ name, targets }) => {
    const edge = dependencies.find((edge) => {
      const supplier = routes.get(edge.target)
      if (!targets.includes(supplier ? entryKey(supplier) : edge.target)) return false
      return edge.relationship === undefined && (edge.usage === "runtime" || edge.basis === "bundled-observed" ||
        mainStack(`${edge.constraint} ${edge.scope ?? ""}`, name))
    })
    const source = sources.find(({ quote, title }) => mainStack(quote ?? title, name))
    const described = descriptions.find((description) => description && mainStack(description, name))
    const selected = scope?.requirements.find((requirement) => "target" in requirement &&
      requirement.capability === "key_exchange" && requirement.role === "client" && requirement.selection === "selected" &&
      targets.includes(requirement.target))
    if (!edge && !source && !described && !selected) return []
    const supplier = edge ? routes.get(edge.target) : targets.map((target) => routes.get(target)).find(Boolean)
    const url = edge?.source ?? source?.url ?? entry.description_source
    return [{ edge, supplier, url, detail: edge?.constraint ?? source?.quote ?? described }]
  })
  if (bundled.length > 1) return
  const [stack] = bundled
  const supplier = stack ? stack.supplier : platformPath.supplier
  const supplied = supplier?.key_exchange
  const defaultSource = supplied?.sources.find((source) => !source.platforms?.length || source.platforms.includes(platform))
  const url = stack ? stack.url : platformPath.edge.source
  if (!supplier || supplied?.status !== "not-pq" || !defaultSource || !url) return
  const edge = stack ? stack.edge : platformPath.edge
  const target = entryKey(supplier)
  const receipt: DependencyReceipt = {
    key: entryKey(entry), capability: "key_exchange", target,
    edge: { target: edge?.target ?? target, source: url, constraint: edge?.constraint ?? stack?.detail ?? supplier.name },
    selection: "platform-tls",
    consumerVersion: entry.latest_known_version ?? null,
    consumerScope: entry.headline_scope,
    supplierScope: supplier.headline_scope,
    supplierBinding: { kind: "protocol", revision: supplier.latest_known_version ?? defaultSource.title },
    operation: { name: "tls", plane: "data", role: "client", platform },
    scope: stack ? `main app traffic using the bundled TLS stack on ${platform}` :
      `outbound TLS when the app uses the ${platform} system provider`,
    classicalDefault: supplied.note || "The supplier's documented TLS key exchange is classical.",
    selectionEvidence: { url, retrieved_at: `${(stack ? sources.find((source) => source.url === url)?.accessed : undefined) ?? entry.last_verified}T00:00:00Z`,
      value: edge?.constraint ?? stack?.detail ?? supplier.name },
    defaultEvidence: { url: defaultSource.url, retrieved_at: `${defaultSource.accessed}T00:00:00Z` },
  }
  return { receipt, edge }
}
