---
schema_version: 3
description: Cloudflare Workers exposes Web Crypto APIs for signing and verifying data.
description_source: https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "cloudflare-workers-sign"
name: "Workers Web Crypto signing"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This entry covers only the named cryptographic operation."
  sources:
    - url: "https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/"
      title: "Web Crypto adds ML-KEM and ML-DSA support · Changelog"
      published: "2026-10-01"
      accessed: "2026-12-03"
      quote: "ML-DSA signs and verifies data."
signatures:
  status: "pq-opt-in"
  requires: [flag]
  since_version: "2026-10-01 (webcrypto_modern_algorithms)"
  algorithm: "ML-DSA-44/65/87"
  note: ""
  sources:
    - url: "https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/"
      title: "Web Crypto adds ML-KEM and ML-DSA support · Changelog"
      published: "2026-10-01"
      accessed: "2026-12-03"
      quote: "ML-DSA signs and verifies data."
    - url: "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/e2d5f6ce237f3e89c06d3bf93b4a8620d82577f0/src/content/changelog/workers/2026-09-28-webcrypto-modern-algorithms.mdx"
      title: "Cloudflare Workers Web Crypto compatibility flag"
      published: "2026-10-01"
      accessed: "2026-12-28"
      quote: "Turn on the `webcrypto_modern_algorithms` compatibility flag to use these features"
summary: "Enable webcrypto_modern_algorithms and explicitly choose an ML-DSA signing key."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
effective: "webcrypto_modern_algorithms"
docs_url: "https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/"
docs_title: "Web Crypto adds ML-KEM and ML-DSA support · Changelog"
how_to_check: "Enable webcrypto_modern_algorithms and explicitly choose an ML-DSA signing key."
statements:
  - url: "https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/"
    title: "Web Crypto adds ML-KEM and ML-DSA support · Changelog"
    publisher: "Cloudflare"
    published: "2026-10-01"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "The Workers Web Crypto API now supports ML-KEM-768, ML-KEM-1024, ML-DSA-44, ML-DSA-65, and ML-DSA-87."
headline_scope: signing
scope_sources:
  - url: https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/
    title: Web Crypto adds ML-KEM and ML-DSA support · Changelog
    published: '2026-10-01'
    accessed: '2026-12-03'
    quote: ML-DSA signs and verifies data.
    id: key-exchange-1
  - url: https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/
    title: Web Crypto adds ML-KEM and ML-DSA support · Changelog
    published: '2026-10-01'
    accessed: '2026-12-03'
    quote: ML-DSA signs and verifies data.
    id: signatures-1
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/e2d5f6ce237f3e89c06d3bf93b4a8620d82577f0/src/content/changelog/workers/2026-09-28-webcrypto-modern-algorithms.mdx"
    title: "Cloudflare Workers Web Crypto compatibility flag"
    published: "2026-10-01"
    accessed: "2026-12-28"
    quote: "Turn on the `webcrypto_modern_algorithms` compatibility flag to use these features"
scopes:
  - id: signing
    label: Workers Web Crypto signing
    operation: signing
    plane: data
    applies_when: The signing operation invoked inside a Worker with modern Web Crypto algorithms enabled. HTTPS transport is separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-applicable
        note: This entry covers only the named cryptographic operation.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: pq-opt-in
        note: The signing operation invoked inside a Worker with modern Web Crypto algorithms enabled. HTTPS transport is separate.
        basis: primary
        since_version: 2026-10-01 (webcrypto_modern_algorithms)
        algorithm: ML-DSA-44/65/87
        source_refs:
          - signatures-1
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Enable webcrypto_modern_algorithms and explicitly choose an ML-DSA signing key.

## Official statements

- [Web Crypto adds ML-KEM and ML-DSA support · Changelog](<https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/>) · 2026-10-01
