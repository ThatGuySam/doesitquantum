---
schema_version: 3
description: An implementation of the HPKE hybrid encryption standard (RFC 9180) in pure Rust.
description_source: https://crates.io/api/v1/crates/hpke
latest_known_version: 0.15.3
latest_known_version_source: https://index.crates.io/hp/ke/hpke
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/hpke
id: "hpke"
name: "hpke"
kind: "package"
ecosystem: "crates"
vendor: "rozbb"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  requires:
    - flag
  status: "pq-opt-in"
  since_version: "0.14.0"
  algorithm: "ML-KEM and X-Wing"
  note: "Select a compatible HPKE suite. Version 0.15.2 adds a fallible X-Wing variant that rejects non-contributory inputs."
  sources:
    - url: "https://docs.rs/crate/hpke/0.14.0/source/Cargo.toml"
      title: "docs.rs · Cargo.toml"
      published: null
      accessed: "2026-12-03"
      quote: "dep:ml-kem"
    - url: "https://raw.githubusercontent.com/rozbb/rust-hpke/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "Enables the ML-KEM-768+X25519 (aka XWing) hybrid post-quantum KEM"
    - url: "https://docs.rs/crate/hpke/0.15.2/source/CHANGELOG.md"
      title: "HPKE 0.15.2 changelog"
      published: "2026-11-26"
      accessed: "2026-12-03"
      quote: "Added `kem::XWingRejectNonContrib`"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/hpke"
      title: "crates.io publisher metadata for hpke"
      published: null
      accessed: "2026-12-03"
      quote: "An implementation of the HPKE hybrid encryption standard (RFC 9180) in pure Rust"
summary: "Rust applications can choose an HPKE suite with ML-KEM or X-Wing from hpke 0.14.0."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: kem
scope_sources:
  - url: https://docs.rs/crate/hpke/0.14.0/source/Cargo.toml
    title: docs.rs · Cargo.toml
    published: null
    accessed: '2026-12-03'
    quote: dep:ml-kem
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/rozbb/rust-hpke/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: Enables the ML-KEM-768+X25519 (aka XWing) hybrid post-quantum KEM
    id: key-exchange-2
  - url: https://docs.rs/crate/hpke/0.15.2/source/CHANGELOG.md
    title: HPKE 0.15.2 changelog
    published: '2026-11-26'
    accessed: '2026-12-03'
    quote: Added `kem::XWingRejectNonContrib`
    id: key-exchange-3
  - url: https://crates.io/api/v1/crates/hpke
    title: crates.io publisher metadata for hpke
    published: null
    accessed: '2026-12-03'
    quote: An implementation of the HPKE hybrid encryption standard (RFC 9180) in pure Rust
    id: signatures-1
  - id: registry-1
    url: https://index.crates.io/hp/ke/hpke
    title: hpke 0.15.2 registry dependency declaration
    quote: '"name":"ml-kem","req":"^0.3"'
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://index.crates.io/hp/ke/hpke
    title: hpke 0.15.2 registry dependency declaration
    quote: '"name":"x-wing","req":"^0.1.1"'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: kem
    label: Rust HPKE KEM selection
    operation: kem
    plane: data
    applies_when: The application enables the corresponding feature and selects ML-KEM or X-Wing for HPKE key encapsulation.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - key-exchange-3
      - signatures-1
      - registry-1
      - registry-2
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Select a compatible HPKE suite. Version 0.15.2 adds a fallible X-Wing variant that rejects non-contributory inputs.
        basis: primary
        since_version: 0.14.0
        algorithm: ML-KEM and X-Wing
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-3
      - role: local
        capability: signatures
        status: not-applicable
        note: The HPKE key encapsulation step does not sign messages.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: local
        capability: key_exchange
        group: kem-backend
        target: crates/ml-kem
        version_constraint: ^0.3 (optional)
        applies_when: The build enables the optional ml-kem dependency for an HPKE suite that uses ML-KEM.
        feature: Optional ML-KEM implementation
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 0.15.2 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: local
        capability: key_exchange
        group: kem-backend
        target: crates/x-wing
        version_constraint: ^0.1.1 (optional)
        applies_when: The build enables the optional x-wing dependency for an HPKE suite that combines ML-KEM-768 with X25519.
        feature: Optional X-Wing KEM
        source_refs:
          - registry-2
        selection: eligible
        evaluation:
          status: unresolved
          note: The 0.15.2 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: crates/aead
    constraint: ^0.6.1
    usage: runtime
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/aes-gcm
    constraint: ^0.11.0
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/chacha20poly1305
    constraint: ^0.11.0
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/criterion
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: build
  - target: crates/curve25519-dalek
    constraint: ^5
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/hex
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: build
  - target: crates/hex-literal
    constraint: ^1
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: build
  - target: crates/hkdf
    constraint: ^0.13
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/hybrid-array
    constraint: ^0.4.13
    usage: runtime
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/ml-kem
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/p256
    constraint: ^0.14.0
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/p384
    constraint: ^0.14.0
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/p521
    constraint: ^0.14.0
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/rand
    constraint: ^0.10.2
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: build
  - target: crates/rand_core
    constraint: ^0.10.1
    usage: runtime
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: build
  - target: crates/serde_json
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: build
  - target: crates/sha2
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/sha3
    constraint: ^0.12
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/shake
    constraint: ^0.1.0
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/subtle
    constraint: ^2.6
    usage: runtime
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/turboshake
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/x-wing
    constraint: ^0.1.1
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/x25519-dalek
    constraint: ^3.0.0
    usage: possible
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/hp/ke/hpke
    basis: declared
    phase: runtime
---

Rust applications can choose an HPKE suite with ML-KEM or X-Wing from hpke 0.14.0.
