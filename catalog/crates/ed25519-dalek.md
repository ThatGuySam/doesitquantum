---
schema_version: 2
id: "ed25519-dalek"
name: "ed25519-dalek"
kind: "package"
ecosystem: "crates"
vendor: "dalek-cryptography"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/ed25519-dalek"
      title: "crates.io publisher metadata for ed25519-dalek"
      published: null
      accessed: "2026-12-03"
      quote: "Fast and efficient ed25519 EdDSA key generations, signing, and verification in pure Rust."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The crate implements Ed25519."
  sources:
    - url: "https://crates.io/api/v1/crates/ed25519-dalek"
      title: "crates.io publisher metadata for ed25519-dalek"
      published: null
      accessed: "2026-12-03"
      quote: "Fast and efficient ed25519 EdDSA key generations"
summary: "Check Ed25519 where this dependency is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://crates.io/api/v1/crates/ed25519-dalek
    title: crates.io publisher metadata for ed25519-dalek
    published: null
    accessed: '2026-12-03'
    quote: Fast and efficient ed25519 EdDSA key generations, signing, and verification in pure Rust.
    id: key-exchange-1
  - url: https://crates.io/api/v1/crates/ed25519-dalek
    title: crates.io publisher metadata for ed25519-dalek
    published: null
    accessed: '2026-12-03'
    quote: Fast and efficient ed25519 EdDSA key generations
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: Check Ed25519 where this dependency is used.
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
        note: Check Ed25519 where this dependency is used.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The crate implements Ed25519.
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

Check Ed25519 where this dependency is used.
