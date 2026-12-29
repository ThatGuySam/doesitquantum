---
schema_version: 3
description: "FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard."
description_source: https://crates.io/api/v1/crates/fips203
latest_known_version: 0.5.0
latest_known_version_source: https://crates.io/api/v1/crates/fips203
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/fips203
id: "fips203"
name: "fips203"
kind: "package"
ecosystem: "crates"
vendor: "integritychain"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "0.4.0"
  algorithm: "ML-KEM"
  note: "Select the parameter set with the library API."
  sources:
    - url: "https://docs.rs/fips203/0.4.0/fips203/"
      title: "docs.rs · fips203"
      published: null
      accessed: "2026-12-03"
      quote: "Module-Lattice-Based Key-Encapsulation Mechanism"
    - url: "https://raw.githubusercontent.com/integritychain/fips203/5564559d13accac0a428adc496186d072aa61c58/README.md"
      title: "fips203 key generation example"
      published: null
      accessed: "2026-12-28"
      quote: "let (alice_ek, alice_dk) = ml_kem_512::KG::try_keygen().unwrap();"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/fips203"
      title: "crates.io publisher metadata for fips203"
      published: null
      accessed: "2026-12-03"
      quote: "FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard"
summary: "Select an ML-KEM parameter set in the Rust API to generate encapsulation and decapsulation keys."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: kem
scope_sources:
  - url: https://docs.rs/fips203/0.4.0/fips203/
    title: docs.rs · fips203
    published: null
    accessed: '2026-12-03'
    quote: Module-Lattice-Based Key-Encapsulation Mechanism
    id: key-exchange-1
  - url: https://crates.io/api/v1/crates/fips203
    title: crates.io publisher metadata for fips203
    published: null
    accessed: '2026-12-03'
    quote: 'FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard'
    id: signatures-1
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/integritychain/fips203/5564559d13accac0a428adc496186d072aa61c58/README.md"
    title: "fips203 key generation example"
    published: null
    accessed: "2026-12-28"
    quote: "let (alice_ek, alice_dk) = ml_kem_512::KG::try_keygen().unwrap();"
scopes:
  - id: kem
    label: Local KEM or key agreement API
    operation: kem
    plane: data
    applies_when: The caller chooses an ML-KEM parameter set such as ML-KEM-512 when generating keys with fips203.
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
        note: Select the parameter set with the library API.
        basis: primary
        since_version: 0.4.0
        algorithm: ML-KEM
        source_refs:
          - key-exchange-1
          - key-exchange-setup
      - role: local
        capability: signatures
        status: not-applicable
        note: The fips203 API handles key encapsulation and has no signing operation.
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
    source: https://index.crates.io/fi/ps/fips203
    basis: declared
    phase: build
  - target: crates/flate2
    constraint: ^1.0.27
    usage: possible
    source: https://index.crates.io/fi/ps/fips203
    basis: declared
    phase: build
  - target: crates/hex
    constraint: ^0.4.3
    usage: possible
    source: https://index.crates.io/fi/ps/fips203
    basis: declared
    phase: build
  - target: crates/hex-literal
    constraint: ^0.4.1
    usage: possible
    source: https://index.crates.io/fi/ps/fips203
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.8.5
    usage: possible
    source: https://index.crates.io/fi/ps/fips203
    basis: declared
    phase: build
  - target: crates/rand_chacha
    constraint: ^0.3.1
    usage: possible
    source: https://index.crates.io/fi/ps/fips203
    basis: declared
    phase: build
  - target: crates/rand_core
    constraint: ^0.6.4
    usage: runtime
    source: https://index.crates.io/fi/ps/fips203
    basis: declared
    phase: runtime
  - target: crates/regex
    constraint: ^1.10.2
    usage: possible
    source: https://index.crates.io/fi/ps/fips203
    basis: declared
    phase: build
  - target: crates/serde_json
    constraint: ^1.0.127
    usage: possible
    source: https://index.crates.io/fi/ps/fips203
    basis: declared
    phase: build
  - target: crates/sha3
    constraint: ^0.10.9
    usage: runtime
    source: https://index.crates.io/fi/ps/fips203
    basis: declared
    phase: runtime
  - target: crates/subtle
    constraint: ^2.5.0
    usage: runtime
    source: https://index.crates.io/fi/ps/fips203
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1.6.0
    usage: runtime
    source: https://index.crates.io/fi/ps/fips203
    basis: declared
    phase: runtime
---

Select an ML-KEM parameter set in the Rust API to generate encapsulation and decapsulation keys.
