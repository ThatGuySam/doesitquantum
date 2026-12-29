---
schema_version: 3
description: Create and decode JWTs in a strongly typed way.
description_source: https://crates.io/api/v1/crates/jsonwebtoken
latest_known_version: 12.0.0
latest_known_version_source: https://crates.io/api/v1/crates/jsonwebtoken
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/jsonwebtoken
dependencies:
  - target: crates/aws-lc-rs
    constraint: ^1.15.0
    usage: possible
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: runtime
  - target: crates/base64
    constraint: ^0.23
    usage: runtime
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: runtime
  - target: crates/criterion
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: build
  - target: crates/ed25519-dalek
    constraint: ^3
    usage: possible
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: both
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: runtime
  - target: crates/hmac
    constraint: ^0.13
    usage: possible
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: runtime
  - target: crates/js-sys
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: runtime
  - target: crates/p256
    constraint: ^0.14
    usage: possible
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: runtime
  - target: crates/p384
    constraint: ^0.14
    usage: possible
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: runtime
  - target: crates/pem
    constraint: ^4
    usage: possible
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: runtime
  - target: crates/rand
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: build
  - target: crates/rsa
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0.228
    usage: runtime
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: runtime
  - target: crates/serde_json
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: runtime
  - target: crates/sha2
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: runtime
  - target: crates/signature
    constraint: ^3
    usage: runtime
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: runtime
  - target: crates/simple_asn1
    constraint: ^0.6
    usage: possible
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: runtime
  - target: crates/time
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: build
  - target: crates/wasm-bindgen-test
    constraint: ^0.3.1
    usage: possible
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: build
  - target: crates/zeroize
    constraint: ^1.8.2
    usage: runtime
    source: https://index.crates.io/js/on/jsonwebtoken
    basis: declared
    phase: runtime
id: "jsonwebtoken"
name: jsonwebtoken (Rust crate)
kind: "package"
ecosystem: "crates"
vendor: "Keats"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/jsonwebtoken"
      title: "crates.io publisher metadata for jsonwebtoken"
      published: null
      accessed: "2026-12-03"
      quote: "Create and decode JWTs in a strongly typed way."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The released algorithm enum lists classical and symmetric algorithms. ML-DSA is tracked in issue 534."
  sources:
    - url: "https://raw.githubusercontent.com/Keats/jsonwebtoken/master/src/algorithms.rs"
      title: "raw.githubusercontent.com · algorithms.rs"
      published: null
      accessed: "2026-12-03"
      quote: "pub enum Algorithm"
    - url: "https://github.com/Keats/jsonwebtoken/issues/534"
      title: "Open upstream tracker"
      published: "2026-08-12"
      accessed: "2026-12-03"
      quote: "Support for ML-DSA signed JWTs"
summary: "The Rust jsonwebtoken crate lists classical and symmetric methods for JWT signatures. Its ML-DSA issue tracks proposed support."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://crates.io/api/v1/crates/jsonwebtoken
    title: crates.io publisher metadata for jsonwebtoken
    published: null
    accessed: '2026-12-03'
    quote: Create and decode JWTs in a strongly typed way.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/Keats/jsonwebtoken/master/src/algorithms.rs
    title: raw.githubusercontent.com · algorithms.rs
    published: null
    accessed: '2026-12-03'
    quote: pub enum Algorithm
    id: signatures-1
  - url: https://github.com/Keats/jsonwebtoken/issues/534
    title: Open upstream tracker
    published: '2026-08-12'
    accessed: '2026-12-03'
    quote: Support for ML-DSA signed JWTs
    id: signatures-2
  - id: registry-1
    url: https://index.crates.io/js/on/jsonwebtoken
    title: jsonwebtoken 12.0.0 registry dependency declaration
    quote: '"name":"aws-lc-rs","req":"^1.15.0"'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: token-signing
    label: Rust JWT signing and verification
    operation: token-signing
    plane: data
    applies_when: The Rust application signs or verifies a JWT with a built-in jsonwebtoken algorithm.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
      - registry-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: The released algorithm enum lists classical and symmetric algorithms. ML-DSA is tracked in issue 534.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: signatures
        group: aws-lc-rs
        target: crates/aws-lc-rs
        version_constraint: ^1.15.0 (optional)
        applies_when: The application selects the optional aws-lc-rs backend for JWT signatures.
        feature: Optional signing provider
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 12.0.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

The Rust jsonwebtoken crate lists classical and symmetric methods for JWT signatures. Its ML-DSA issue tracks proposed support.
