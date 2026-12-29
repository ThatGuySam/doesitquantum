---
schema_version: 3
description: X25519 elliptic curve Diffie-Hellman key exchange in pure-Rust, using curve25519-dalek.
description_source: https://crates.io/api/v1/crates/x25519-dalek
latest_known_version: 3.0.0
latest_known_version_source: https://crates.io/api/v1/crates/x25519-dalek
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/x25519-dalek
id: "x25519-dalek"
name: "x25519-dalek"
kind: "package"
ecosystem: "crates"
vendor: "dalek-cryptography"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The crate implements X25519 Diffie–Hellman."
  sources:
    - url: "https://crates.io/api/v1/crates/x25519-dalek"
      title: "crates.io publisher metadata for x25519-dalek"
      published: null
      accessed: "2026-12-03"
      quote: "X25519 elliptic curve Diffie-Hellman key exchange"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/x25519-dalek"
      title: "crates.io publisher metadata for x25519-dalek"
      published: null
      accessed: "2026-12-03"
      quote: "X25519 elliptic curve Diffie-Hellman key exchange in pure-Rust, using curve25519-dalek."
summary: "The x25519-dalek crate implements classical X25519 Diffie–Hellman key agreement."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: kem
scope_sources:
  - url: https://crates.io/api/v1/crates/x25519-dalek
    title: crates.io publisher metadata for x25519-dalek
    published: null
    accessed: '2026-12-03'
    quote: X25519 elliptic curve Diffie-Hellman key exchange
    id: key-exchange-1
  - url: https://crates.io/api/v1/crates/x25519-dalek
    title: crates.io publisher metadata for x25519-dalek
    published: null
    accessed: '2026-12-03'
    quote: X25519 elliptic curve Diffie-Hellman key exchange in pure-Rust, using curve25519-dalek.
    id: signatures-1
scopes:
  - id: kem
    label: Local KEM or key agreement API
    operation: kem
    plane: data
    applies_when: The Rust application calls x25519-dalek to establish a shared secret.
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
        note: The crate implements X25519 Diffie–Hellman.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-applicable
        note: The X25519 key agreement API does not sign messages.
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
  - target: crates/criterion
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/x2/55/x25519-dalek
    basis: declared
    phase: build
  - target: crates/curve25519-dalek
    constraint: ^5.0.0
    usage: runtime
    source: https://index.crates.io/x2/55/x25519-dalek
    basis: declared
    phase: runtime
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/x2/55/x25519-dalek
    basis: declared
    phase: both
  - target: crates/postcard
    constraint: ^1
    usage: possible
    source: https://index.crates.io/x2/55/x25519-dalek
    basis: declared
    phase: build
  - target: crates/rand_core
    constraint: ^0.10
    usage: runtime
    source: https://index.crates.io/x2/55/x25519-dalek
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1
    usage: possible
    source: https://index.crates.io/x2/55/x25519-dalek
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1
    usage: possible
    source: https://index.crates.io/x2/55/x25519-dalek
    basis: declared
    phase: runtime
---

The x25519-dalek crate implements classical X25519 Diffie–Hellman key agreement.
