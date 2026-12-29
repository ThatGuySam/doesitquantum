---
schema_version: 3
description: A (mostly) pure-Rust implementation of various common cryptographic algorithms.
description_source: https://crates.io/api/v1/crates/rust-crypto
latest_known_version: 0.2.36
latest_known_version_source: https://crates.io/api/v1/crates/rust-crypto
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/rust-crypto
id: "rust-crypto"
name: "rust-crypto"
kind: "package"
ecosystem: "crates"
vendor: "DaGenix"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: "Curve25519"
  note: "The rust-crypto 0.2.36 public-key implementation exposes classical Curve25519 and Ed25519 modules. This covers the DaGenix crate."
  sources:
    - url: "https://docs.rs/crate/rust-crypto/0.2.36/source/src/lib.rs"
      title: "rust-crypto 0.2.36 public module list"
      published: null
      accessed: "2026-12-03"
      quote: "pub mod curve25519; pub mod digest; pub mod ed25519;"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The crate exposes Ed25519 signatures."
  sources:
    - url: "https://raw.githubusercontent.com/DaGenix/rust-crypto/master/src/lib.rs"
      title: "raw.githubusercontent.com · lib.rs"
      published: null
      accessed: "2026-12-03"
      quote: "pub mod ed25519;"
summary: "The rust-crypto 0.2.36 crate exposes classical Curve25519 key agreement and Ed25519 signatures."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://docs.rs/crate/rust-crypto/0.2.36/source/src/lib.rs
    title: rust-crypto 0.2.36 public module list
    published: null
    accessed: '2026-12-03'
    quote: pub mod curve25519; pub mod digest; pub mod ed25519;
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/DaGenix/rust-crypto/master/src/lib.rs
    title: raw.githubusercontent.com · lib.rs
    published: null
    accessed: '2026-12-03'
    quote: pub mod ed25519;
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: The application uses the curve25519 or ed25519 module from the DaGenix rust-crypto crate.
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
        note: The rust-crypto 0.2.36 public-key implementation exposes classical Curve25519 and Ed25519 modules. This covers the DaGenix crate.
        basis: primary
        since_version: null
        algorithm: Curve25519
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The crate exposes Ed25519 signatures.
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
  - target: crates/gcc
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/ru/st/rust-crypto
    basis: declared
    phase: build
  - target: crates/libc
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/ru/st/rust-crypto
    basis: declared
    phase: runtime
  - target: crates/rand
    constraint: ^0.3
    usage: runtime
    source: https://index.crates.io/ru/st/rust-crypto
    basis: declared
    phase: runtime
  - target: crates/rustc-serialize
    constraint: ^0.3
    usage: runtime
    source: https://index.crates.io/ru/st/rust-crypto
    basis: declared
    phase: runtime
  - target: crates/time
    constraint: ^0.1
    usage: runtime
    source: https://index.crates.io/ru/st/rust-crypto
    basis: declared
    phase: runtime
---

The rust-crypto 0.2.36 crate exposes classical Curve25519 key agreement and Ed25519 signatures.
