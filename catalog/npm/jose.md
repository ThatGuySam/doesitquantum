---
schema_version: 3
description: JWA, JWS, JWE, JWT, JWK, JWKS for Node.js, Browser, Cloudflare Workers, Deno, Bun.
description_source: https://registry.npmjs.org/jose/latest
latest_known_version: 6.3.1
latest_known_version_source: https://registry.npmjs.org/jose/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/jose
id: "jose"
name: "jose"
kind: "package"
ecosystem: "npm"
vendor: "panva"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The built-in JWE key management table in 6.2.19 lists RSA, ECDH and symmetric options."
  sources:
    - url: "https://raw.githubusercontent.com/panva/jose/v6.2.19/src/lib/jwe_algorithms.ts"
      title: "raw.githubusercontent.com · jwe_algorithms.ts"
      published: null
      accessed: "2026-12-03"
      quote: "'ECDH-ES': ecdh('direct-key-agreement'),"
signatures:
  status: "pq-opt-in"
  since_version: "6.1.0"
  algorithm: "ML-DSA"
  note: "Select an ML-DSA JWS algorithm and use a runtime with the corresponding Web Crypto support."
  sources:
    - url: "https://github.com/panva/jose/releases/tag/v6.1.0"
      title: "panva/jose v6.1.0 release notes"
      published: "2025-08-27"
      accessed: "2026-12-03"
      quote: "support for the ML-DSA PQC Algorithm Identifiers"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "github.com/panva"
statements:
  - url: "https://github.com/panva/jose/releases/tag/v6.1.0"
    title: "Release v6.1.0 · panva/jose"
    publisher: "panva"
    published: "2025-08-27"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "support for the ML-DSA PQC Algorithm Identifiers"
headline_scope: token-signing
scope_sources:
  - url: https://raw.githubusercontent.com/panva/jose/v6.2.19/src/lib/jwe_algorithms.ts
    title: raw.githubusercontent.com · jwe_algorithms.ts
    published: null
    accessed: '2026-12-03'
    quote: '''ECDH-ES'': ecdh(''direct-key-agreement''),'
    id: key-exchange-1
  - url: https://github.com/panva/jose/releases/tag/v6.1.0
    title: panva/jose v6.1.0 release notes
    published: '2025-08-27'
    accessed: '2026-12-03'
    quote: support for the ML-DSA PQC Algorithm Identifiers
    id: signatures-1
scopes:
  - id: token-signing
    label: JOSE token signing and encryption
    operation: token-signing
    plane: data
    applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The built-in JWE key management table in 6.2.19 lists RSA, ECDH and symmetric options.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Select an ML-DSA JWS algorithm and use a runtime with the corresponding Web Crypto support.
        basis: primary
        since_version: 6.1.0
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies: []
---

Check the recorded algorithm, minimum version and provider for the feature you use.

## Official statements

- [Release v6.1.0 · panva/jose](<https://github.com/panva/jose/releases/tag/v6.1.0>) · 2025-08-27
