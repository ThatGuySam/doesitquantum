---
schema_version: 3
description: This JavaScript library implements key agreement and signatures on the secp256k1 curve.
description_source: https://registry.npmjs.org/@noble%2Fsecp256k1/latest
latest_known_version: 3.3.0
latest_known_version_source: https://registry.npmjs.org/@noble%2Fsecp256k1/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/@noble/secp256k1
id: "@noble/secp256k1"
name: "@noble/secp256k1"
kind: "package"
ecosystem: "npm"
vendor: "paulmillr"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The package implements secp256k1."
  sources:
    - url: "https://raw.githubusercontent.com/paulmillr/noble-secp256k1/main/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "JS implementation of secp256k1 signatures & ECDH."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The package implements secp256k1."
  sources:
    - url: "https://raw.githubusercontent.com/paulmillr/noble-secp256k1/main/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "JS implementation of secp256k1 signatures & ECDH."
    - url: "https://github.com/paulmillr/noble-secp256k1/releases/tag/3.3.0"
      title: "noble-secp256k1 3.3.0 release"
      published: null
      accessed: "2026-12-09"
      quote: "3.3.0"
summary: "Provides classical secp256k1 signatures and key agreement."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://raw.githubusercontent.com/paulmillr/noble-secp256k1/main/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: JS implementation of secp256k1 signatures & ECDH.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/paulmillr/noble-secp256k1/main/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: JS implementation of secp256k1 signatures & ECDH.
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: Provides classical secp256k1 signatures and key agreement.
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
        note: The package implements secp256k1.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The package implements secp256k1.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies: []
---

Provides classical secp256k1 signatures and key agreement.
