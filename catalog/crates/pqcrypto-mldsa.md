---
schema_version: 2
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
