---
schema_version: 1
id: "github.com/cloudflare/circl"
name: "github.com/cloudflare/circl"
kind: "package"
ecosystem: "go"
vendor: "cloudflare"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "v1.4.0"
  algorithm: "ML-KEM"
  note: "Use an ML-KEM API explicitly. X-Wing was added in v1.6.0."
  sources:
    - url: "https://github.com/cloudflare/circl/releases/tag/v1.4.0"
      title: "cloudflare/circl v1.4.0 release notes"
      published: "2024-08-20"
      accessed: "2026-12-03"
      quote: "New: ML-KEM compatible with FIPS-203."
signatures:
  status: "pq-opt-in"
  since_version: "v1.5.0"
  algorithm: "ML-DSA"
  note: "Use the signing API explicitly. SLH-DSA was added in v1.6.2."
  sources:
    - url: "https://github.com/cloudflare/circl/releases/tag/v1.5.0"
      title: "cloudflare/circl v1.5.0 release notes"
      published: "2024-10-10"
      accessed: "2026-12-03"
      quote: "New:** ML-DSA, Module-Lattice-based Digital Signature Algorithm."
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
