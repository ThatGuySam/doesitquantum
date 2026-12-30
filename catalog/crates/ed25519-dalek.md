---
schema_version: 3
description: Fast and efficient ed25519 EdDSA key generations, signing, and verification in pure Rust.
description_source: https://crates.io/api/v1/crates/ed25519-dalek
latest_known_version: 3.0.0
latest_known_version_source: https://crates.io/api/v1/crates/ed25519-dalek
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/ed25519-dalek
dependencies:
  - target: crates/blake2
    constraint: =0.11.0-rc.6
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: build
  - target: crates/chacha20
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: build
  - target: crates/criterion
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: build
  - target: crates/curve25519-dalek
    constraint: ^5.0.0
    usage: runtime
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: runtime
  - target: crates/curve25519-dalek
    constraint: ^5.0.0
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: build
  - target: crates/ed25519
    constraint: ^3
    usage: runtime
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: runtime
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: build
  - target: crates/hex
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: build
  - target: crates/hex-literal
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: build
  - target: crates/keccak
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: runtime
  - target: crates/postcard
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: build
  - target: crates/rand_core
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: both
  - target: crates/serde_json
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: build
  - target: crates/sha2
    constraint: ^0.11
    usage: runtime
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: runtime
  - target: crates/sha3
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: build
  - target: crates/signature
    constraint: ^3
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: runtime
  - target: crates/strobe-rs
    constraint: ^0.13
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: runtime
  - target: crates/subtle
    constraint: ^2.3.0
    usage: runtime
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: runtime
  - target: crates/toml
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: build
  - target: crates/x25519-dalek
    constraint: ^3.0.0
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: build
  - target: crates/zeroize
    constraint: ^1.5
    usage: possible
    source: https://index.crates.io/ed/25/ed25519-dalek
    basis: declared
    phase: runtime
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
summary: "The ed25519-dalek crate generates keys and signs and verifies messages with classical Ed25519."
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
    applies_when: The application uses ed25519-dalek to sign a message or verify an Ed25519 signature.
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
        note: The Ed25519 signature API does not establish shared keys.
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

The ed25519-dalek crate generates keys and signs and verifies messages with classical Ed25519.
