---
schema_version: 2
id: "slh-dsa"
name: "slh-dsa"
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
  since_version: "0.1.0"
  algorithm: "SLH-DSA"
  note: "Select a parameter set. Version 0.1.0 updates the implementation to final FIPS 205."
  sources:
    - url: "https://raw.githubusercontent.com/RustCrypto/signatures/master/slh-dsa/CHANGELOG.md"
      title: "raw.githubusercontent.com · CHANGELOG.md"
      published: null
      accessed: "2026-12-03"
      quote: "Implement changes from FIP 205 Initial Public Draft -> FIPS 205 Final"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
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
        note: Select a parameter set. Version 0.1.0 updates the implementation to final FIPS 205.
        basis: primary
        since_version: 0.1.0
        algorithm: SLH-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check the recorded algorithm, minimum version and provider for the feature you use.
