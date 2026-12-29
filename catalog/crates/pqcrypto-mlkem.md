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
  requires: [api-call]
  since_version: "0.1.0"
  algorithm: "ML-KEM"
  note: "Use an ML-KEM module explicitly."
  sources:
    - url: "https://crates.io/api/v1/crates/pqcrypto-mlkem"
      title: "crates.io · pqcrypto-mlkem"
      published: null
      accessed: "2026-12-03"
      quote: "Post-Quantum Key-Encapsulation Mechanism mlkem"
    - url: "https://raw.githubusercontent.com/rustpq/pqcrypto/ea05906fb47c99411b21ce3c2ead3fcffe4a365a/pqcrypto-mlkem/src/lib.rs"
      title: "pqcrypto ML-KEM encapsulation API"
      published: null
      accessed: "2026-12-28"
      quote: "encapsulate as mlkem768_encapsulate, keypair as mlkem768_keypair,"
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
summary: "Choose the ML-KEM parameter set in the function name or import its module directly."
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
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/rustpq/pqcrypto/ea05906fb47c99411b21ce3c2ead3fcffe4a365a/pqcrypto-mlkem/src/lib.rs"
    title: "pqcrypto ML-KEM encapsulation API"
    published: null
    accessed: "2026-12-28"
    quote: "encapsulate as mlkem768_encapsulate, keypair as mlkem768_keypair,"
scopes:
  - id: kem
    label: Local KEM or key agreement API
    operation: kem
    plane: data
    applies_when: The application chooses an ML-KEM module in pqcrypto-mlkem, for example by calling mlkem768_keypair and mlkem768_encapsulate.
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
          - key-exchange-setup
      - role: local
        capability: signatures
        status: not-applicable
        note: The pqcrypto-mlkem API covers key encapsulation only.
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

Choose the ML-KEM parameter set in the function name or import its module directly.
