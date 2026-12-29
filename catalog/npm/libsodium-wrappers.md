---
schema_version: 3
description: The Sodium cryptographic library compiled to pure JavaScript (wrappers).
description_source: https://registry.npmjs.org/libsodium-wrappers/latest
latest_known_version: 0.9.0
latest_known_version_source: https://registry.npmjs.org/libsodium-wrappers/latest
latest_known_version_checked: 2026-12-22
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/libsodium-wrappers
id: "libsodium-wrappers"
name: "libsodium-wrappers"
kind: "package"
ecosystem: "npm"
vendor: "jedisct1"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  requires:
    - api-call
  status: "pq-opt-in"
  since_version: "0.8.3"
  algorithm: "ML-KEM-768 and X-Wing"
  note: "Use crypto_kem or the X-Wing API explicitly. The older crypto_kx path uses X25519."
  sources:
    - url: "https://cdn.jsdelivr.net/npm/libsodium-wrappers@0.8.3/dist/modules/libsodium-wrappers.js"
      title: "cdn.jsdelivr.net · libsodium-wrappers.js"
      published: null
      accessed: "2026-12-03"
      quote: "crypto_kem_xwing_keypair"
    - url: "https://github.com/jedisct1/libsodium.js/issues/365"
      title: "Closed upstream tracker"
      published: "2026-03-19"
      accessed: "2026-12-03"
      quote: "Is ML-KEM already usable?"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The documented signing API uses Ed25519."
  sources:
    - url: "https://doc.libsodium.org/public-key_cryptography/public-key_signatures"
      title: "doc.libsodium.org · public-key_signatures"
      published: null
      accessed: "2026-12-03"
      quote: "Ed25519"
summary: "libsodium-wrappers 0.8.3 offers ML-KEM-768 and X-Wing through its encapsulation APIs. The crypto_kx API uses X25519 and the signing API uses Ed25519."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://cdn.jsdelivr.net/npm/libsodium-wrappers@0.8.3/dist/modules/libsodium-wrappers.js
    title: cdn.jsdelivr.net · libsodium-wrappers.js
    published: null
    accessed: '2026-12-03'
    quote: crypto_kem_xwing_keypair
    id: key-exchange-1
  - url: https://github.com/jedisct1/libsodium.js/issues/365
    title: Closed upstream tracker
    published: '2026-03-19'
    accessed: '2026-12-03'
    quote: Is ML-KEM already usable?
    id: key-exchange-2
  - url: https://doc.libsodium.org/public-key_cryptography/public-key_signatures
    title: doc.libsodium.org · public-key_signatures
    published: null
    accessed: '2026-12-03'
    quote: Ed25519
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: The JavaScript application calls crypto_kem or the X-Wing API to encapsulate a shared secret.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Use crypto_kem or the X-Wing API explicitly. The older crypto_kx path uses X25519.
        basis: primary
        since_version: 0.8.3
        algorithm: ML-KEM-768 and X-Wing
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: local
        capability: signatures
        status: not-pq
        note: The documented signing API uses Ed25519.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: npm/libsodium
    constraint: ^0.9.0
    usage: runtime
    source: https://registry.npmjs.org/libsodium-wrappers/0.9.0
    basis: declared
---

libsodium-wrappers 0.8.3 offers ML-KEM-768 and X-Wing through its encapsulation APIs. The crypto_kx API uses X25519 and the signing API uses Ed25519.
