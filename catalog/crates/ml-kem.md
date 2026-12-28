---
schema_version: 3
description: This Rust crate implements the ML-KEM key encapsulation mechanism defined in FIPS 203.
description_source: https://crates.io/api/v1/crates/ml-kem
latest_known_version: 0.3.8
latest_known_version_source: https://index.crates.io/ml/-k/ml-kem
latest_known_version_checked: 2026-12-13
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
  requires: [api-call]
  since_version: "0.2.0"
  algorithm: "ML-KEM"
  note: "Use the ML-KEM API explicitly. Version 0.2.0 updates the implementation to final FIPS 203."
  sources:
    - url: "https://raw.githubusercontent.com/RustCrypto/KEMs/master/ml-kem/CHANGELOG.md"
      title: "raw.githubusercontent.com · CHANGELOG.md"
      published: null
      accessed: "2026-12-03"
      quote: "Update to FIPS 203 final"
    - url: "https://raw.githubusercontent.com/RustCrypto/KEMs/9bcd024f0d18641e967ce1e05e86acad31b4ddaf/ml-kem/src/lib.rs"
      title: "RustCrypto ML-KEM key generation example"
      published: null
      accessed: "2026-12-28"
      quote: "let (dk, ek) = MlKem768::generate_keypair();"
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
summary: "Choose an ML-KEM parameter set in the RustCrypto API. The crate implements key encapsulation."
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
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/RustCrypto/KEMs/9bcd024f0d18641e967ce1e05e86acad31b4ddaf/ml-kem/src/lib.rs"
    title: "RustCrypto ML-KEM key generation example"
    published: null
    accessed: "2026-12-28"
    quote: "let (dk, ek) = MlKem768::generate_keypair();"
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
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: crates/const-oid
    constraint: ^0.10.1
    usage: possible
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: runtime
  - target: crates/cpufeatures
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: runtime
  - target: crates/criterion
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: build
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: build
  - target: crates/hex
    constraint: ^0.4.3
    usage: possible
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: build
  - target: crates/hex-literal
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: build
  - target: crates/hybrid-array
    constraint: ^0.4.8
    usage: runtime
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: runtime
  - target: crates/keccak
    constraint: ^0.2.3
    usage: runtime
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: runtime
  - target: crates/kem
    constraint: ^0.3
    usage: runtime
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: runtime
  - target: crates/module-lattice
    constraint: ^0.2.7
    usage: runtime
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: runtime
  - target: crates/num-rational
    constraint: ^0.4.2
    usage: possible
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: build
  - target: crates/pkcs8
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: runtime
  - target: crates/rand_core
    constraint: ^0.10
    usage: runtime
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0.208
    usage: possible
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: build
  - target: crates/serde_json
    constraint: ^1.0.125
    usage: possible
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: build
  - target: crates/sha3
    constraint: ^0.12
    usage: runtime
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: runtime
  - target: crates/shake
    constraint: ^0.1
    usage: runtime
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1.8.1
    usage: possible
    source: https://index.crates.io/ml/-k/ml-kem
    basis: declared
    phase: runtime
---

Choose an ML-KEM parameter set in the RustCrypto API. The crate implements key encapsulation.
