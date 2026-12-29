---
schema_version: 3
description: "FIPS 204: Module-Lattice-Based Digital Signature Standard."
description_source: https://crates.io/api/v1/crates/fips204
latest_known_version: 0.5.2
latest_known_version_source: https://index.crates.io/fi/ps/fips204
latest_known_version_checked: 2026-12-21
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/fips204
dependencies:
  - target: crates/criterion
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/fi/ps/fips204
    basis: declared
    phase: build
  - target: crates/flate2
    constraint: ^1.0.27
    usage: possible
    source: https://index.crates.io/fi/ps/fips204
    basis: declared
    phase: build
  - target: crates/hex
    constraint: ^0.4.3
    usage: possible
    source: https://index.crates.io/fi/ps/fips204
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.8.5
    usage: possible
    source: https://index.crates.io/fi/ps/fips204
    basis: declared
    phase: build
  - target: crates/rand_chacha
    constraint: ^0.3.1
    usage: possible
    source: https://index.crates.io/fi/ps/fips204
    basis: declared
    phase: build
  - target: crates/rand_core
    constraint: ^0.6.4
    usage: runtime
    source: https://index.crates.io/fi/ps/fips204
    basis: declared
    phase: runtime
  - target: crates/regex
    constraint: ^1.10.2
    usage: possible
    source: https://index.crates.io/fi/ps/fips204
    basis: declared
    phase: build
  - target: crates/serde_json
    constraint: ^1.0.127
    usage: possible
    source: https://index.crates.io/fi/ps/fips204
    basis: declared
    phase: build
  - target: crates/sha2
    constraint: ^0.10.8
    usage: possible
    source: https://index.crates.io/fi/ps/fips204
    basis: declared
    phase: build
  - target: crates/sha3
    constraint: ^0.10.9
    usage: runtime
    source: https://index.crates.io/fi/ps/fips204
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1.6.0
    usage: runtime
    source: https://index.crates.io/fi/ps/fips204
    basis: declared
    phase: runtime
id: "fips204"
name: "fips204"
kind: "package"
ecosystem: "crates"
vendor: "integritychain"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/fips204"
      title: "crates.io publisher metadata for fips204"
      published: null
      accessed: "2026-12-03"
      quote: "FIPS 204: Module-Lattice-Based Digital Signature Standard"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "0.4.0"
  algorithm: "ML-DSA"
  note: "Select the parameter set with the library API."
  sources:
    - url: "https://docs.rs/fips204/0.4.0/fips204/"
      title: "docs.rs · fips204"
      published: null
      accessed: "2026-12-03"
      quote: "Module-Lattice-Based Digital Signature"
    - url: "https://raw.githubusercontent.com/integritychain/fips204/efc34cf316af5b28953ae9b1933bfafbfce491ff/src/lib.rs"
      title: "fips204 signing example"
      published: null
      accessed: "2026-12-28"
      quote: "let (pk1, sk) = ml_dsa_44::try_keygen()?;"
summary: "Select the ML-DSA parameter set when generating the signing and verification keys."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: signing
scope_sources:
  - url: https://crates.io/api/v1/crates/fips204
    title: crates.io publisher metadata for fips204
    published: null
    accessed: '2026-12-03'
    quote: 'FIPS 204: Module-Lattice-Based Digital Signature Standard'
    id: key-exchange-1
  - url: https://docs.rs/fips204/0.4.0/fips204/
    title: docs.rs · fips204
    published: null
    accessed: '2026-12-03'
    quote: Module-Lattice-Based Digital Signature
    id: signatures-1
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/integritychain/fips204/efc34cf316af5b28953ae9b1933bfafbfce491ff/src/lib.rs"
    title: "fips204 signing example"
    published: null
    accessed: "2026-12-28"
    quote: "let (pk1, sk) = ml_dsa_44::try_keygen()?;"
scopes:
  - id: signing
    label: Local signature API
    operation: signing
    plane: data
    applies_when: The caller selects an ML-DSA parameter set such as ML-DSA-44 for signing or verification with fips204.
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
        note: Select the parameter set with the library API.
        basis: primary
        since_version: 0.4.0
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Select the ML-DSA parameter set when generating the signing and verification keys.
