---
schema_version: 1
id: "cloudflare-managed-keys"
name: "R2 and KV internal key management"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The storage documentation does not identify a customer-callable ML-KEM operation."
  sources:
    - url: "https://developers.cloudflare.com/r2/reference/data-security/"
      title: "Data security · Cloudflare R2 docs"
      published: null
      accessed: "2026-12-03"
      quote: "the same key management systems we use for managing encrypted data across Cloudflare internally"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "No verified post-quantum signing status for this scope."
  sources: []
summary: "Distinguish storage key management from the explicitly callable Workers Web Crypto algorithms."
last_verified: "2026-12-03"
confidence: "unverified"
responsibility: "provider-managed"
docs_url: "https://developers.cloudflare.com/r2/reference/data-security/"
docs_title: "Data security · Cloudflare R2 docs"
how_to_check: "Distinguish storage key management from the explicitly callable Workers Web Crypto algorithms."
---

Distinguish storage key management from the explicitly callable Workers Web Crypto algorithms.
