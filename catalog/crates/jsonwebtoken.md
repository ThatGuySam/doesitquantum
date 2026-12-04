---
schema_version: 2
id: "jsonwebtoken"
name: "jsonwebtoken"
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
summary: "Check JWT signing and verification where this dependency is used."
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
    applies_when: Check JWT signing and verification where this dependency is used.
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
        applies_when: Check JWT signing and verification where this dependency is used.
        feature: Optional signing provider
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 12.0.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check JWT signing and verification where this dependency is used.
