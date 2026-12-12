---
schema_version: 3
description: Cloudflare R2 manages the keys used to encrypt stored objects.
description_source: https://developers.cloudflare.com/r2/reference/data-security/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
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
  status: not-applicable
  since_version: null
  algorithm: null
  note: The documented R2 and KV at-rest operation uses provider-managed AES-256 encryption. Key agreement and digital signatures are outside this storage operation. Cloudflare’s internal key-management transport is a separate scope.
  sources:
    - url: https://developers.cloudflare.com/r2/reference/data-security/
      title: Data security · Cloudflare R2 docs
      published: null
      accessed: 2026-12-11
      quote: Objects are encrypted using AES-256
    - url: https://developers.cloudflare.com/kv/reference/data-security/
      title: Data security · Cloudflare Workers KV docs
      published: null
      accessed: 2026-12-11
      quote: Encryption keys are managed by Cloudflare
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: The documented R2 and KV at-rest operation uses provider-managed AES-256 encryption. Key agreement and digital signatures are outside this storage operation. Cloudflare’s internal key-management transport is a separate scope.
  sources:
    - url: https://developers.cloudflare.com/r2/reference/data-security/
      title: Data security · Cloudflare R2 docs
      published: null
      accessed: 2026-12-11
      quote: Objects are encrypted using AES-256
    - url: https://developers.cloudflare.com/kv/reference/data-security/
      title: Data security · Cloudflare Workers KV docs
      published: null
      accessed: 2026-12-11
      quote: Encryption keys are managed by Cloudflare
summary: Cloudflare R2 and KV use provider-managed AES-256 for data at rest. This operation involves neither a public-key exchange nor a digital signature.
last_verified: 2026-12-11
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
    accessed: 2026-12-03
    quote: the same key management systems we use for managing encrypted data across Cloudflare internally
    id: key-exchange-1
  - url: https://developers.cloudflare.com/r2/reference/data-security/
    title: Data security · Cloudflare R2 docs
    published: null
    accessed: 2026-12-11
    quote: Objects are encrypted using AES-256
    id: search-gap-key-exchange-1
  - url: https://developers.cloudflare.com/kv/reference/data-security/
    title: Data security · Cloudflare Workers KV docs
    published: null
    accessed: 2026-12-11
    quote: Encryption keys are managed by Cloudflare
    id: search-gap-key-exchange-2
  - url: https://developers.cloudflare.com/r2/reference/data-security/
    title: Data security · Cloudflare R2 docs
    published: null
    accessed: 2026-12-11
    quote: Objects are encrypted using AES-256
    id: search-gap-signatures-1
  - url: https://developers.cloudflare.com/kv/reference/data-security/
    title: Data security · Cloudflare Workers KV docs
    published: null
    accessed: 2026-12-11
    quote: Encryption keys are managed by Cloudflare
    id: search-gap-signatures-2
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
    claims:
      - role: local
        capability: key_exchange
        status: not-applicable
        note: The documented R2 and KV at-rest operation uses provider-managed AES-256 encryption. Key agreement and digital signatures are outside this storage operation. Cloudflare’s internal key-management transport is a separate scope.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-gap-key-exchange-1
          - search-gap-key-exchange-2
      - role: local
        capability: signatures
        status: not-applicable
        note: The documented R2 and KV at-rest operation uses provider-managed AES-256 encryption. Key agreement and digital signatures are outside this storage operation. Cloudflare’s internal key-management transport is a separate scope.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-gap-signatures-1
          - search-gap-signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Cloudflare R2 and KV use provider-managed AES-256 for data at rest. This operation involves neither a public-key exchange nor a digital signature.
