---
schema_version: 3
description: Pure Rust implementation of the X-Wing Key Encapsulation Mechanism (draft 06).
description_source: https://crates.io/api/v1/crates/x-wing
latest_known_version: 0.1.1
latest_known_version_source: https://crates.io/api/v1/crates/x-wing
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/x-wing
id: "x-wing"
name: "x-wing"
kind: "package"
ecosystem: "crates"
vendor: "RustCrypto"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "0.1.0"
  algorithm: "X-Wing"
  note: "Select X-Wing for encapsulation. Version 0.1.1 adds a fallible decapsulation API for rejecting non-contributory inputs."
  sources:
    - url: "https://docs.rs/x-wing/0.1.0/x_wing/"
      title: "docs.rs · x_wing"
      published: null
      accessed: "2026-12-03"
      quote: "ML-KEM-768"
    - url: "https://docs.rs/crate/x-wing/0.1.1/source/CHANGELOG.md"
      title: "X-Wing 0.1.1 changelog"
      published: "2026-10-01"
      accessed: "2026-12-03"
      quote: "Fallible `DecapsulationKeyRejectNonContrib` and `DecapsulationError`"
    - url: "https://docs.rs/x-wing/0.1.1/x_wing/"
      title: "RustCrypto X-Wing 0.1.1 key encapsulation"
      published: null
      accessed: "2026-12-24"
      quote: "hybrid key encapsulation mechanism (PQ/T KEM) built on X25519 and ML-KEM-768."
    - url: "https://raw.githubusercontent.com/RustCrypto/KEMs/086c295975026cc9fcecc508f38cdcb9a08d4906/x-wing/src/lib.rs"
      title: "RustCrypto X-Wing encapsulation example"
      published: null
      accessed: "2026-12-28"
      quote: "let (sk, pk) = XWingKem::generate_keypair();"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/x-wing"
      title: "crates.io publisher metadata for x-wing"
      published: null
      accessed: "2026-12-03"
      quote: "Pure Rust implementation of the X-Wing Key Encapsulation Mechanism (draft 06)"
summary: "Call the X-Wing API to use hybrid encapsulation. Applications choose the protocol that carries those keys."
last_verified: "2026-12-24"
confidence: "primary"
headline_scope: kem
scope_sources:
  - url: https://docs.rs/x-wing/0.1.0/x_wing/
    title: docs.rs · x_wing
    published: null
    accessed: '2026-12-03'
    quote: ML-KEM-768
    id: key-exchange-1
  - url: https://docs.rs/crate/x-wing/0.1.1/source/CHANGELOG.md
    title: X-Wing 0.1.1 changelog
    published: '2026-10-01'
    accessed: '2026-12-03'
    quote: Fallible `DecapsulationKeyRejectNonContrib` and `DecapsulationError`
    id: key-exchange-2
  - url: https://crates.io/api/v1/crates/x-wing
    title: crates.io publisher metadata for x-wing
    published: null
    accessed: '2026-12-03'
    quote: Pure Rust implementation of the X-Wing Key Encapsulation Mechanism (draft 06)
    id: signatures-1
  - id: registry-1
    url: https://index.crates.io/x-/wi/x-wing
    title: x-wing 0.1.1 registry dependency declaration
    quote: '"name":"ml-kem","req":"^0.3"'
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://index.crates.io/x-/wi/x-wing
    title: x-wing 0.1.1 registry dependency declaration
    quote: '"name":"x25519-dalek","req":"^3"'
    published: null
    accessed: '2026-12-03'
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/RustCrypto/KEMs/086c295975026cc9fcecc508f38cdcb9a08d4906/x-wing/src/lib.rs"
    title: "RustCrypto X-Wing encapsulation example"
    published: null
    accessed: "2026-12-28"
    quote: "let (sk, pk) = XWingKem::generate_keypair();"
scopes:
  - id: kem
    label: Rust X-Wing KEM API
    operation: kem
    plane: data
    applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - registry-1
      - registry-2
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Select X-Wing for encapsulation. Version 0.1.1 adds a fallible decapsulation API for rejecting non-contributory inputs.
        basis: primary
        since_version: 0.1.0
        algorithm: X-Wing
        source_refs:
          - key-exchange-1
          - key-exchange-2
          - key-exchange-setup
      - role: local
        capability: signatures
        status: not-applicable
        note: Check the recorded algorithm, minimum version and provider for the feature you use.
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
        group: ml-kem
        target: crates/ml-kem
        version_constraint: ^0.3
        applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
        feature: ML-KEM component
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.1.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: local
        capability: key_exchange
        group: x25519-dalek
        target: crates/x25519-dalek
        version_constraint: ^3
        applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
        feature: X25519 component
        source_refs:
          - registry-2
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.1.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/x-/wi/x-wing
    basis: declared
    phase: build
  - target: crates/hex
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/x-/wi/x-wing
    basis: declared
    phase: build
  - target: crates/kem
    constraint: ^0.3
    usage: runtime
    source: https://index.crates.io/x-/wi/x-wing
    basis: declared
    phase: runtime
  - target: crates/ml-kem
    constraint: ^0.3
    usage: runtime
    source: https://index.crates.io/x-/wi/x-wing
    basis: declared
    phase: runtime
  - target: crates/rand_core
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/x-/wi/x-wing
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1
    usage: possible
    source: https://index.crates.io/x-/wi/x-wing
    basis: declared
    phase: build
  - target: crates/serde_json
    constraint: ^1
    usage: possible
    source: https://index.crates.io/x-/wi/x-wing
    basis: declared
    phase: build
  - target: crates/sha3
    constraint: ^0.12
    usage: runtime
    source: https://index.crates.io/x-/wi/x-wing
    basis: declared
    phase: runtime
  - target: crates/shake
    constraint: ^0.1
    usage: runtime
    source: https://index.crates.io/x-/wi/x-wing
    basis: declared
    phase: runtime
  - target: crates/x25519-dalek
    constraint: ^3
    usage: runtime
    source: https://index.crates.io/x-/wi/x-wing
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1.8.1
    usage: possible
    source: https://index.crates.io/x-/wi/x-wing
    basis: declared
    phase: runtime
---

Call the X-Wing API to use hybrid encapsulation. Applications choose the protocol that carries those keys.

[X-Wing 0.1.1](https://docs.rs/x-wing/0.1.1/x_wing/) combines X25519 with ML-KEM-768 for key encapsulation.
