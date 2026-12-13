---
schema_version: 3
description: This Rust crate implements the ML-KEM key encapsulation algorithm.
description_source: https://crates.io/api/v1/crates/pqcrypto-mlkem
latest_known_version: 0.1.1
latest_known_version_source: https://crates.io/api/v1/crates/pqcrypto-mlkem
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/pqcrypto-mlkem
id: "pqcrypto-mlkem"
name: "pqcrypto-mlkem"
kind: "package"
ecosystem: "crates"
vendor: "rustpq"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "0.1.0"
  algorithm: "ML-KEM"
  note: "Use an ML-KEM module explicitly."
  sources:
    - url: "https://crates.io/api/v1/crates/pqcrypto-mlkem"
      title: "crates.io · pqcrypto-mlkem"
      published: null
      accessed: "2026-12-03"
      quote: "Post-Quantum Key-Encapsulation Mechanism mlkem"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/pqcrypto-mlkem"
      title: "crates.io publisher metadata for pqcrypto-mlkem"
      published: null
      accessed: "2026-12-03"
      quote: "Post-Quantum Key-Encapsulation Mechanism mlkem"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: kem
scope_sources:
  - url: https://crates.io/api/v1/crates/pqcrypto-mlkem
    title: crates.io · pqcrypto-mlkem
    published: null
    accessed: '2026-12-03'
    quote: Post-Quantum Key-Encapsulation Mechanism mlkem
    id: key-exchange-1
  - url: https://crates.io/api/v1/crates/pqcrypto-mlkem
    title: crates.io publisher metadata for pqcrypto-mlkem
    published: null
    accessed: '2026-12-03'
    quote: Post-Quantum Key-Encapsulation Mechanism mlkem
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
        note: Use an ML-KEM module explicitly.
        basis: primary
        since_version: 0.1.0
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
  - target: crates/cc
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/pq/cr/pqcrypto-mlkem
    basis: declared
    phase: build
  - target: crates/glob
    constraint: ^0.3.0
    usage: possible
    source: https://index.crates.io/pq/cr/pqcrypto-mlkem
    basis: declared
    phase: build
  - target: crates/libc
    constraint: ^0.2.0
    usage: runtime
    source: https://index.crates.io/pq/cr/pqcrypto-mlkem
    basis: declared
    phase: runtime
  - target: crates/pqcrypto-internals
    constraint: ^0.2.6
    usage: runtime
    source: https://index.crates.io/pq/cr/pqcrypto-mlkem
    basis: declared
    phase: runtime
  - target: crates/pqcrypto-traits
    constraint: ^0.3.5
    usage: runtime
    source: https://index.crates.io/pq/cr/pqcrypto-mlkem
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/pq/cr/pqcrypto-mlkem
    basis: declared
    phase: runtime
  - target: crates/serde-big-array
    constraint: ^0.5.1
    usage: possible
    source: https://index.crates.io/pq/cr/pqcrypto-mlkem
    basis: declared
    phase: runtime
---

Check the recorded algorithm, minimum version and provider for the feature you use.
