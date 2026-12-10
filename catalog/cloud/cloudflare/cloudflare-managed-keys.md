---
schema_version: 3
description: Cloudflare R2 manages the keys used to encrypt stored objects.
description_source: https://developers.cloudflare.com/r2/reference/data-security/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "provider-managed"
docs_url: "https://developers.cloudflare.com/r2/reference/data-security/"
docs_title: "Data security · Cloudflare R2 docs"
how_to_check: "Distinguish storage key management from the explicitly callable Workers Web Crypto algorithms."
headline_scope: storage-encryption
scope_sources:
  - url: https://developers.cloudflare.com/r2/reference/data-security/
    title: Data security · Cloudflare R2 docs
    published: null
    accessed: '2026-12-03'
    quote: the same key management systems we use for managing encrypted data across Cloudflare internally
    id: key-exchange-1
scopes:
  - id: storage-encryption
    label: Managed storage key operation
    operation: storage-encryption
    plane: at-rest
    applies_when: Provider-managed keys for storage encryption. The Workers Web Crypto APIs are separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Distinguish storage key management from the explicitly callable Workers Web Crypto algorithms.
