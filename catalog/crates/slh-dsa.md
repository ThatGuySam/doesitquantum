---
schema_version: 3
description: Pure Rust implementation of SLH-DSA (aka SPHINCS+) as described in the FIPS-205 standard.
description_source: https://crates.io/api/v1/crates/slh-dsa
latest_known_version: 0.2.0
latest_known_version_source: https://crates.io/api/v1/crates/slh-dsa
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/slh-dsa
dependencies:
  - target: crates/aes
    constraint: ^0.9.0-rc.2
    usage: possible
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: build
  - target: crates/cipher
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: build
  - target: crates/const-oid
    constraint: ^0.10
    usage: runtime
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: runtime
  - target: crates/criterion
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: build
  - target: crates/crypto-bigint
    constraint: ^0.7.7
    usage: possible
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: build
  - target: crates/ctr
    constraint: ^0.10.0-rc.3
    usage: possible
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: build
  - target: crates/digest
    constraint: ^0.11
    usage: runtime
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: runtime
  - target: crates/hex
    constraint: ^0.4.1
    usage: possible
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: build
  - target: crates/hex-literal
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: build
  - target: crates/hmac
    constraint: ^0.13
    usage: runtime
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: runtime
  - target: crates/hybrid-array
    constraint: ^0.4
    usage: runtime
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: runtime
  - target: crates/paste
    constraint: ^1.0.15
    usage: possible
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: build
  - target: crates/pkcs8
    constraint: ^0.11
    usage: runtime
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: runtime
  - target: crates/pkcs8
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: build
  - target: crates/proptest
    constraint: ^1.11.0
    usage: possible
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: build
  - target: crates/rand_core
    constraint: ^0.10
    usage: runtime
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0.207
    usage: possible
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: build
  - target: crates/serde_json
    constraint: ^1.0.124
    usage: possible
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: build
  - target: crates/sha2
    constraint: ^0.11
    usage: runtime
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: runtime
  - target: crates/shake
    constraint: ^0.1
    usage: runtime
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: runtime
  - target: crates/signature
    constraint: ^3
    usage: runtime
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: runtime
  - target: crates/typenum
    constraint: ^1.20
    usage: runtime
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: runtime
  - target: crates/zerocopy
    constraint: ^0.8
    usage: runtime
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1.8.1
    usage: possible
    source: https://index.crates.io/sl/h-/slh-dsa
    basis: declared
    phase: runtime
id: "slh-dsa"
name: slh-dsa (Rust crate)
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
    - url: "https://crates.io/api/v1/crates/slh-dsa"
      title: "crates.io publisher metadata for slh-dsa"
      published: null
      accessed: "2026-12-03"
      quote: "Pure Rust implementation of SLH-DSA (aka SPHINCS+) as described in the FIPS-205 standard"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "0.1.0"
  algorithm: "SLH-DSA"
  note: "Select a parameter set. Version 0.1.0 updates the implementation to final FIPS 205."
  sources:
    - url: "https://raw.githubusercontent.com/RustCrypto/signatures/master/slh-dsa/CHANGELOG.md"
      title: "raw.githubusercontent.com · CHANGELOG.md"
      published: null
      accessed: "2026-12-03"
      quote: "Implement changes from FIP 205 Initial Public Draft -> FIPS 205 Final"
    - url: "https://raw.githubusercontent.com/RustCrypto/signatures/69d25bc5ba2f1512104e0341e1155801af28d053/slh-dsa/src/lib.rs"
      title: "RustCrypto SLH-DSA signing example"
      published: null
      accessed: "2026-12-28"
      quote: "let sk = SigningKey::<Shake128f>::new(&mut rng);"
summary: "Select the SLH-DSA parameter set when creating a signing key. The crate also verifies signatures."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: signing
scope_sources:
  - url: https://crates.io/api/v1/crates/slh-dsa
    title: crates.io publisher metadata for slh-dsa
    published: null
    accessed: '2026-12-03'
    quote: Pure Rust implementation of SLH-DSA (aka SPHINCS+) as described in the FIPS-205 standard
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/RustCrypto/signatures/master/slh-dsa/CHANGELOG.md
    title: raw.githubusercontent.com · CHANGELOG.md
    published: null
    accessed: '2026-12-03'
    quote: Implement changes from FIP 205 Initial Public Draft -> FIPS 205 Final
    id: signatures-1
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/RustCrypto/signatures/69d25bc5ba2f1512104e0341e1155801af28d053/slh-dsa/src/lib.rs"
    title: "RustCrypto SLH-DSA signing example"
    published: null
    accessed: "2026-12-28"
    quote: "let sk = SigningKey::<Shake128f>::new(&mut rng);"
scopes:
  - id: signing
    label: Local signature API
    operation: signing
    plane: data
    applies_when: The application chooses an SLH-DSA parameter set such as Shake128f for the signing key.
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
        note: Select a parameter set. Version 0.1.0 updates the implementation to final FIPS 205.
        basis: primary
        since_version: 0.1.0
        algorithm: SLH-DSA
        source_refs:
          - signatures-1
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Select the SLH-DSA parameter set when creating a signing key. The crate also verifies signatures.
