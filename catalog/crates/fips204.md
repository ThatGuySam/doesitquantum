---
schema_version: 2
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
  since_version: "0.4.0"
  algorithm: "ML-DSA"
  note: "Select the parameter set with the library API."
  sources:
    - url: "https://docs.rs/fips204/0.4.0/fips204/"
      title: "docs.rs · fips204"
      published: null
      accessed: "2026-12-03"
      quote: "Module-Lattice-Based Digital Signature"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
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
        note: Select the parameter set with the library API.
        basis: primary
        since_version: 0.4.0
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check the recorded algorithm, minimum version and provider for the feature you use.
