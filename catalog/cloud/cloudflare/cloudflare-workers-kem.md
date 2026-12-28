---
schema_version: 3
description: Cloudflare Workers exposes Web Crypto APIs for key encapsulation in serverless code.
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
id: "cloudflare-workers-kem"
name: "Workers Web Crypto key encapsulation"
kind: "cloud-service"
ecosystem: "cloud"
vendor: "Cloudflare"
parent: "cloudflare"
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [flag]
  since_version: "2026-10-01 (webcrypto_modern_algorithms)"
  algorithm: "ML-KEM-768/1024"
  note: ""
  sources:
    - url: "https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/"
      title: "Web Crypto adds ML-KEM and ML-DSA support · Changelog"
      published: "2026-10-01"
      accessed: "2026-12-03"
      quote: "The Workers Web Crypto API now supports ML-KEM-768, ML-KEM-1024, ML-DSA-44, ML-DSA-65, and ML-DSA-87."
    - url: "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/e2d5f6ce237f3e89c06d3bf93b4a8620d82577f0/src/content/changelog/workers/2026-09-28-webcrypto-modern-algorithms.mdx"
      title: "Cloudflare Workers Web Crypto compatibility flag"
      published: "2026-10-01"
      accessed: "2026-12-28"
      quote: "Turn on the `webcrypto_modern_algorithms` compatibility flag to use these features"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This entry covers only the named cryptographic operation."
  sources:
    - url: "https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/"
      title: "Web Crypto adds ML-KEM and ML-DSA support · Changelog"
      published: "2026-10-01"
      accessed: "2026-12-03"
      quote: "ML-KEM establishes shared secrets"
summary: "Enable webcrypto_modern_algorithms and invoke the KEM API in the Worker."
last_verified: "2026-12-09"
confidence: "primary"
responsibility: "customer-configured"
effective: "webcrypto_modern_algorithms"
docs_url: "https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/"
docs_title: "Web Crypto adds ML-KEM and ML-DSA support · Changelog"
how_to_check: "Enable webcrypto_modern_algorithms and invoke the KEM API in the Worker."
statements:
  - url: "https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/"
    title: "Web Crypto adds ML-KEM and ML-DSA support · Changelog"
    publisher: "Cloudflare"
    published: "2026-10-01"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "The Workers Web Crypto API now supports ML-KEM-768, ML-KEM-1024, ML-DSA-44, ML-DSA-65, and ML-DSA-87."
headline_scope: kem
scope_sources:
  - url: https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/
    title: Web Crypto adds ML-KEM and ML-DSA support · Changelog
    published: '2026-10-01'
    accessed: '2026-12-03'
    quote: The Workers Web Crypto API now supports ML-KEM-768, ML-KEM-1024, ML-DSA-44, ML-DSA-65, and ML-DSA-87.
    id: key-exchange-1
  - url: https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/
    title: Web Crypto adds ML-KEM and ML-DSA support · Changelog
    published: '2026-10-01'
    accessed: '2026-12-03'
    quote: ML-KEM establishes shared secrets
    id: signatures-1
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/cloudflare/cloudflare-docs/e2d5f6ce237f3e89c06d3bf93b4a8620d82577f0/src/content/changelog/workers/2026-09-28-webcrypto-modern-algorithms.mdx"
    title: "Cloudflare Workers Web Crypto compatibility flag"
    published: "2026-10-01"
    accessed: "2026-12-28"
    quote: "Turn on the `webcrypto_modern_algorithms` compatibility flag to use these features"
scopes:
  - id: kem
    label: Workers Web Crypto encapsulation
    operation: kem
    plane: data
    applies_when: The KEM operation invoked inside a Worker with modern Web Crypto algorithms enabled. HTTPS transport is separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: The KEM operation invoked inside a Worker with modern Web Crypto algorithms enabled. HTTPS transport is separate.
        basis: primary
        since_version: 2026-10-01 (webcrypto_modern_algorithms)
        algorithm: ML-KEM-768/1024
        source_refs:
          - key-exchange-1
          - key-exchange-setup
      - role: local
        capability: signatures
        status: not-applicable
        note: This entry covers only the named cryptographic operation.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Enable webcrypto_modern_algorithms and invoke the KEM API in the Worker.

## Official statements

- [Web Crypto adds ML-KEM and ML-DSA support · Changelog](<https://developers.cloudflare.com/changelog/post/2026-09-28-webcrypto-modern-algorithms/>) · 2026-10-01
