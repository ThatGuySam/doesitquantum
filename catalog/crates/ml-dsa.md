---
schema_version: 3
description: Pure Rust implementation of ML-DSA (formerly known as CRYSTALS-Dilithium) as described in FIPS-204 (final).
description_source: https://crates.io/api/v1/crates/ml-dsa
latest_known_version: 0.1.3
latest_known_version_source: https://index.crates.io/ml/-d/ml-dsa
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/ml-dsa
dependencies:
  - target: crates/const-oid
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/ml/-d/ml-dsa
    basis: declared
    phase: runtime
  - target: crates/criterion
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/ml/-d/ml-dsa
    basis: declared
    phase: build
  - target: crates/crypto-common
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/ml/-d/ml-dsa
    basis: declared
    phase: runtime
  - target: crates/ctutils
    constraint: ^0.4.7
    usage: runtime
    source: https://index.crates.io/ml/-d/ml-dsa
    basis: declared
    phase: runtime
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/ml/-d/ml-dsa
    basis: declared
    phase: build
  - target: crates/hex
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/ml/-d/ml-dsa
    basis: declared
    phase: build
  - target: crates/hex-literal
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ml/-d/ml-dsa
    basis: declared
    phase: build
  - target: crates/hybrid-array
    constraint: ^0.4
    usage: runtime
    source: https://index.crates.io/ml/-d/ml-dsa
    basis: declared
    phase: runtime
  - target: crates/module-lattice
    constraint: ^0.2.6
    usage: runtime
    source: https://index.crates.io/ml/-d/ml-dsa
    basis: declared
    phase: runtime
  - target: crates/pkcs8
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/ml/-d/ml-dsa
    basis: declared
    phase: both
  - target: crates/proptest
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ml/-d/ml-dsa
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0.215
    usage: possible
    source: https://index.crates.io/ml/-d/ml-dsa
    basis: declared
    phase: build
  - target: crates/serde_json
    constraint: ^1.0.132
    usage: possible
    source: https://index.crates.io/ml/-d/ml-dsa
    basis: declared
    phase: build
  - target: crates/shake
    constraint: ^0.1
    usage: runtime
    source: https://index.crates.io/ml/-d/ml-dsa
    basis: declared
    phase: runtime
  - target: crates/signature
    constraint: ^3
    usage: runtime
    source: https://index.crates.io/ml/-d/ml-dsa
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1.8.1
    usage: possible
    source: https://index.crates.io/ml/-d/ml-dsa
    basis: declared
    phase: runtime
id: "ml-dsa"
name: ml-dsa (Rust crate)
kind: "package"
ecosystem: "crates"
vendor: "RustCrypto"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/ml-dsa"
      title: "crates.io publisher metadata for ml-dsa"
      published: null
      accessed: "2026-12-03"
      quote: "Pure Rust implementation of ML-DSA (formerly known as CRYSTALS-Dilithium) as described in FIPS-204 (final)"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "0.0.4"
  algorithm: "ML-DSA"
  note: "Select an ML-DSA parameter set with the library API."
  sources:
    - url: "https://docs.rs/ml-dsa/0.0.4/ml_dsa/"
      title: "docs.rs · ml_dsa"
      published: null
      accessed: "2026-12-03"
      quote: "use ml_dsa::{MlDsa65, KeyGen, signature::{Keypair, Signer, Verifier}};"
    - url: "https://raw.githubusercontent.com/RustCrypto/signatures/ml-dsa/v0.1.3/ml-dsa/src/lib.rs"
      title: "RustCrypto ml-dsa 0.1.3 signing example"
      published: null
      accessed: "2026-12-28"
      quote: "let sk = SigningKey::<MlDsa65>::generate();"
summary: "The Rust ml-dsa crate lets callers choose an ML-DSA parameter set when generating signing keys."
last_verified: "2026-12-16"
confidence: "primary"
headline_scope: signing
scope_sources:
  - url: https://crates.io/api/v1/crates/ml-dsa
    title: crates.io publisher metadata for ml-dsa
    published: null
    accessed: '2026-12-03'
    quote: Pure Rust implementation of ML-DSA (formerly known as CRYSTALS-Dilithium) as described in FIPS-204 (final)
    id: key-exchange-1
  - url: https://docs.rs/ml-dsa/0.0.4/ml_dsa/
    title: docs.rs · ml_dsa
    published: null
    accessed: '2026-12-03'
    quote: use ml_dsa::{MlDsa65, KeyGen, signature::{Keypair, Signer, Verifier}};
    id: signatures-1
scopes:
  - id: signing
    label: Local signature API
    operation: signing
    plane: data
    applies_when: The application uses an ML-DSA key type such as MlDsa65 to sign or verify a message.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Select an ML-DSA parameter set with the library API.
        basis: primary
        since_version: 0.0.4
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

The Rust ml-dsa crate lets callers choose an ML-DSA parameter set when generating signing keys.

[The 0.1.3 example](https://docs.rs/ml-dsa/0.1.3/ml_dsa/) generates an ML-DSA-65 signing key with the getrandom feature enabled. The application selects the parameter set.
