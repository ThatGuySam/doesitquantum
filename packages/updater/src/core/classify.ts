import type { Applicability, DirectDependency } from "../../../../scripts/product"
import type { Entry } from "../../../../scripts/schema"
import { normalizeKey } from "./map"

const TYPES = /\b(?:types[- ]only|type stubs?|type definitions?|typed stubs?|type declarations?|type hints only)\b/i
const BUILD = /(?:^|[^\p{L}\p{N}])(?:eslint|babel|webpack|rollup|prettier|typescript|jest|rubocop|clippy|vite[- ]plugin|pytest[- ]plugin)(?=$|[^\p{L}\p{N}])|(?:^|\s)\S+-loader(?:\s|$)/iu
const DIRECT = /(?:^|[^\p{L}\p{N}])(?:crypto(?:graphy|graphic)?|tls|ssl|openssl|libressl|rustls|gnutls|wolfssl|mbedtls|ed25519|x25519|mlkem|ml-kem|rsa|ecdsa|diffie-hellman)(?=$|[^\p{L}\p{N}])/iu
const NETWORK = /(?:^|[^\p{L}\p{N}])(?:https?|ssh|sockets?|websockets?|grpc|requests?|fetch|client|sdk|oauth|jwt|smtp|ftp|dns|proxy|aws|azure|gcp|cloud|api|net|network)(?=$|[^\p{L}\p{N}])/iu

const DEV_NETWORK = /^(?:vite|webpack-dev-server|next|astro|wrangler|gopls|rust-analyzer|ssh-agent|docker|npm|pnpm|yarn|pip|cargo|uv|bun|gcloud|aws-cli|azure-cli)$/i
const BUILD_TIME_REASON = "Registry metadata indicates a build tool without network or public-key operations."
const LOCAL_ONLY_REASON = "Registry metadata indicates local use without network or public-key operations."
const TYPES_ONLY_REASON = "Registry metadata identifies type declarations or stubs."
const UNREVIEWED = { value: "applicable", reason_code: "unreviewed", reason: "Network and public-key operations have not been reviewed yet." } as const

interface Classification {
  applicability: Applicability
  uses_public_key_crypto: Entry["uses_public_key_crypto"]
}

interface PackageMetadata {
  name: string
  description?: string
  keywords?: string[]
  dependencies?: DirectDependency[]
  installScript?: boolean
}

export function isNetworkDevTool(name: string): boolean {
  return DEV_NETWORK.test(name.trim().split("/").at(-1) ?? "")
}

function isBuildTool(name: string): boolean {
  return BUILD.test(name) && !/^@babel\/runtime(?:-|$)/.test(name)
}

export function classifyPackage({ name, description, keywords, dependencies, installScript }: PackageMetadata,
  applicableKeys: ReadonlySet<string>): Classification {
  const identity = [name, ...(keywords ?? [])].join(" ")
  const text = `${identity} ${description ?? ""}`
  if (isNetworkDevTool(name)) return { uses_public_key_crypto: "indirect", applicability: UNREVIEWED }
  if (!installScript && (name.startsWith("@types/") || TYPES.test(text))) {
    return inapplicable("types-or-data-only", TYPES_ONLY_REASON)
  }
  if (DIRECT.test(identity)) return {
    uses_public_key_crypto: "yes",
    applicability: { value: "applicable", reason_code: "direct", reason: "Registry metadata identifies a cryptography or TLS component." },
  }
  if (!installScript && dependencies && !dependencies.some((edge) => (edge.usage === "runtime" || edge.phase === "build" || edge.phase === "both") &&
      applicableKeys.has(normalizeKey(edge.target))) &&
    !DIRECT.test(text) && !NETWORK.test(text) && !/^ws$/i.test(name)) {
    return isBuildTool(name)
      ? inapplicable("build-time-only", BUILD_TIME_REASON)
      : inapplicable("no-network-no-public-key", LOCAL_ONLY_REASON)
  }
  return {
    uses_public_key_crypto: "indirect",
    applicability: UNREVIEWED,
  }
}

function inapplicable(reason_code: Extract<Applicability, { value: "not-applicable" }>["reason_code"], reason: string): Classification {
  return { uses_public_key_crypto: "no", applicability: { value: "not-applicable", reason_code, reason } }
}


const automatedReasons = new Set([
  BUILD_TIME_REASON,
  "Registry metadata identifies a build or testing tool.",
  LOCAL_ONLY_REASON,
  TYPES_ONLY_REASON,
])

export function machineDevToolClassification(entry: Entry): boolean {
  return entry.confidence === "unverified" && automatedReasons.has(entry.applicability?.reason ?? "")
}

export function reclassifyDevTool(entry: Entry, applicableKeys: ReadonlySet<string>): Classification | null {
  if (entry.applicability?.value !== "not-applicable" ||
    (!isNetworkDevTool(entry.id) && !isNetworkDevTool(entry.name) && !isBuildTool(entry.id))) return null
  const result = classifyPackage({
    name: isNetworkDevTool(entry.name) ? entry.name : entry.id,
    description: entry.description ?? undefined,
    dependencies: entry.dependencies,
  }, applicableKeys)
  return result.applicability.value === "applicable" ? result : null
}
