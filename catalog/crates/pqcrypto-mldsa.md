---
schema_version: 3
description: This Rust crate implements the ML-DSA digital signature algorithm.
description_source: https://crates.io/api/v1/crates/pqcrypto-mldsa
latest_known_version: 0.1.2
latest_known_version_source: https://crates.io/api/v1/crates/pqcrypto-mldsa
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/pqcrypto-mldsa
dependencies:
  - target: crates/cc
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/pq/cr/pqcrypto-mldsa
    basis: declared
    phase: build
  - target: crates/glob
    constraint: ^0.3.0
    usage: possible
    source: https://index.crates.io/pq/cr/pqcrypto-mldsa
    basis: declared
    phase: build
  - target: crates/libc
    constraint: ^0.2.0
    usage: runtime
    source: https://index.crates.io/pq/cr/pqcrypto-mldsa
    basis: declared
    phase: runtime
  - target: crates/paste
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/pq/cr/pqcrypto-mldsa
    basis: declared
    phase: runtime
  - target: crates/pqcrypto-internals
    constraint: ^0.2.6
    usage: runtime
    source: https://index.crates.io/pq/cr/pqcrypto-mldsa
    basis: declared
    phase: runtime
  - target: crates/pqcrypto-traits
    constraint: ^0.3.5
    usage: runtime
    source: https://index.crates.io/pq/cr/pqcrypto-mldsa
    basis: declared
    phase: runtime
  - target: crates/rand
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/pq/cr/pqcrypto-mldsa
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/pq/cr/pqcrypto-mldsa
    basis: declared
    phase: runtime
  - target: crates/serde-big-array
    constraint: ^0.5.1
    usage: possible
    source: https://index.crates.io/pq/cr/pqcrypto-mldsa
    basis: declared
    phase: runtime
id: "pqcrypto-mldsa"
name: "pqcrypto-mldsa"
kind: "package"
ecosystem: "crates"
vendor: "rustpq"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/pqcrypto-mldsa"
      title: "crates.io publisher metadata for pqcrypto-mldsa"
      published: null
      accessed: "2026-12-03"
      quote: "Post-Quantum Signature Scheme mldsa"
signatures:
  status: "pq-opt-in"
  since_version: "0.1.0"
  algorithm: "ML-DSA"
  note: "Use an ML-DSA module explicitly."
  sources:
    - url: "https://crates.io/api/v1/crates/pqcrypto-mldsa"
      title: "crates.io · pqcrypto-mldsa"
      published: null
      accessed: "2026-12-03"
      quote: "Post-Quantum Signature Scheme mldsa"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: signing
scope_sources:
  - url: https://crates.io/api/v1/crates/pqcrypto-mldsa
    title: crates.io publisher metadata for pqcrypto-mldsa
    published: null
    accessed: '2026-12-03'
    quote: Post-Quantum Signature Scheme mldsa
    id: key-exchange-1
  - url: https://crates.io/api/v1/crates/pqcrypto-mldsa
    title: crates.io · pqcrypto-mldsa
    published: null
    accessed: '2026-12-03'
    quote: Post-Quantum Signature Scheme mldsa
    id: signatures-1
scopes:
  - id: signing
    label: Local signature API
    operation: signing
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
        capability: signatures
        status: pq-opt-in
        note: Use an ML-DSA module explicitly.
        basis: primary
        since_version: 0.1.0
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check the recorded algorithm, minimum version and provider for the feature you use.
