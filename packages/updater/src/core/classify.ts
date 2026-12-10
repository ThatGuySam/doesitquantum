import type { Applicability, DirectDependency } from "../../../../scripts/product"
import type { Entry } from "../../../../scripts/schema"
import { normalizeKey } from "./map"

const TYPES = /\b(?:types[- ]only|type stubs?|type definitions?|typed stubs?|type declarations?|type hints only)\b/i
const BUILD = /(?:^|[^\p{L}\p{N}])(?:eslint|babel|webpack|rollup|prettier|typescript|jest|rubocop|clippy|vite[- ]plugin|pytest[- ]plugin)(?=$|[^\p{L}\p{N}])|(?:^|\s)\S+-loader(?:\s|$)/iu
const DIRECT = /(?:^|[^\p{L}\p{N}])(?:crypto(?:graphy|graphic)?|tls|ssl|openssl|libressl|rustls|gnutls|wolfssl|mbedtls|ed25519|x25519|mlkem|ml-kem|rsa|ecdsa|diffie-hellman)(?=$|[^\p{L}\p{N}])/iu
const NETWORK = /(?:^|[^\p{L}\p{N}])(?:https?|ssh|sockets?|websockets?|grpc|requests?|fetch|client|sdk|oauth|jwt|smtp|ftp|dns|proxy|aws|azure|gcp|cloud|api|net|network)(?=$|[^\p{L}\p{N}])/iu

interface Classification {
  applicability: Applicability
  uses_public_key_crypto: Entry["uses_public_key_crypto"]
}

export function classifyPackage({ name, description, keywords, dependencies }: {
  name: string
  description?: string
  keywords?: string[]
  dependencies?: DirectDependency[]
}, applicableKeys: ReadonlySet<string>): Classification {
  const identity = [name, ...(keywords ?? [])].join(" ")
  const text = `${identity} ${description ?? ""}`
  if (name.startsWith("@types/") || TYPES.test(text)) {
    return inapplicable("types-or-data-only", "Registry metadata identifies type declarations or stubs.")
  }
  if (BUILD.test(identity) && !/^@babel\/runtime(?:-|$)/.test(name)) {
    return inapplicable("build-time-only", "Registry metadata identifies a build or testing tool.")
  }
  if (DIRECT.test(identity)) return {
    uses_public_key_crypto: "yes",
    applicability: { value: "applicable", reason_code: "direct", reason: "Registry metadata identifies a cryptography or TLS component." },
  }
  if (dependencies && !dependencies.some((edge) => edge.usage === "runtime" && applicableKeys.has(normalizeKey(edge.target))) &&
    !DIRECT.test(text) && !NETWORK.test(text) && !/^ws$/i.test(name)) {
    return inapplicable("no-network-no-public-key", "Registry metadata indicates local use without network or public-key operations.")
  }
  return {
    uses_public_key_crypto: "indirect",
    applicability: { value: "applicable", reason_code: "unreviewed", reason: "Network and public-key operations have not been reviewed yet." },
  }
}

function inapplicable(reason_code: Extract<Applicability, { value: "not-applicable" }>["reason_code"], reason: string): Classification {
  return { uses_public_key_crypto: "no", applicability: { value: "not-applicable", reason_code, reason } }
}
