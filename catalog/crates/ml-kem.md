---
schema_version: 3
description: This Rust crate implements the ML-KEM key encapsulation mechanism defined in FIPS 203.
description_source: https://crates.io/api/v1/crates/ml-kem
latest_known_version: 0.3.7
latest_known_version_source: https://index.crates.io/ml/-k/ml-kem
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/ml-kem
id: "ml-kem"
name: ml-kem (Rust crate)
kind: "package"
ecosystem: "crates"
vendor: "RustCrypto"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "0.2.0"
  algorithm: "ML-KEM"
  note: "Use the ML-KEM API explicitly. Version 0.2.0 updates the implementation to final FIPS 203."
  sources:
    - url: "https://raw.githubusercontent.com/RustCrypto/KEMs/master/ml-kem/CHANGELOG.md"
      title: "raw.githubusercontent.com · CHANGELOG.md"
      published: null
      accessed: "2026-12-03"
      quote: "Update to FIPS 203 final"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/ml-kem"
      title: "crates.io publisher metadata for ml-kem"
      published: null
      accessed: "2026-12-03"
      quote: "Pure Rust implementation of the Module-Lattice-Based Key-Encapsulation Mechanism Standard (formerly known as Kyber) as described in FIPS 203"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: kem
scope_sources:
  - url: https://raw.githubusercontent.com/RustCrypto/KEMs/master/ml-kem/CHANGELOG.md
    title: raw.githubusercontent.com · CHANGELOG.md
    published: null
    accessed: '2026-12-03'
    quote: Update to FIPS 203 final
    id: key-exchange-1
  - url: https://crates.io/api/v1/crates/ml-kem
    title: crates.io publisher metadata for ml-kem
    published: null
    accessed: '2026-12-03'
    quote: Pure Rust implementation of the Module-Lattice-Based Key-Encapsulation Mechanism Standard (formerly known as Kyber) as described in FIPS 203
    id: signatures-1
scopes:
  - id: kem
    label: Local KEM or key agreement API
    operation: kem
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
        status: pq-opt-in
        note: Use the ML-KEM API explicitly. Version 0.2.0 updates the implementation to final FIPS 203.
        basis: primary
        since_version: 0.2.0
        algorithm: ML-KEM
        source_refs:
          - key-exchange-1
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
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: crates/const-oid
    constraint: ^0.10.1
    usage: possible
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
  - target: crates/hybrid-array
    constraint: ^0.4.8
    usage: runtime
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
  - target: crates/kem
    constraint: ^0.3
    usage: runtime
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
  - target: crates/module-lattice
    constraint: ^0.2.6
    usage: runtime
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
  - target: crates/pkcs8
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
  - target: crates/rand_core
    constraint: ^0.10
    usage: runtime
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
  - target: crates/sha3
    constraint: ^0.12
    usage: runtime
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
  - target: crates/shake
    constraint: ^0.1
    usage: runtime
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
  - target: crates/zeroize
    constraint: ^1.8.1
    usage: possible
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
---

Check the recorded algorithm, minimum version and provider for the feature you use.
