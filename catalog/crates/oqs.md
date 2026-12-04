---
schema_version: 2
id: "oqs"
name: "oqs"
kind: "package"
ecosystem: "crates"
vendor: "open-quantum-safe"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "0.10.0"
  algorithm: "ML-KEM"
  note: "Choose an ML-KEM mechanism supported by the liboqs build."
  sources:
    - url: "https://github.com/open-quantum-safe/liboqs-rust/releases/tag/v0.10.0"
      title: "open-quantum-safe/liboqs-rust v0.10.0 release notes"
      published: "2024-12-17"
      accessed: "2026-12-03"
      quote: "New algorithms: ML-KEM (FIPS 203), ML-DSA (FIPS 204)"
signatures:
  status: "pq-opt-in"
  since_version: "0.10.0"
  algorithm: "ML-DSA"
  note: "Choose an ML-DSA mechanism supported by the liboqs build."
  sources:
    - url: "https://github.com/open-quantum-safe/liboqs-rust/releases/tag/v0.10.0"
      title: "open-quantum-safe/liboqs-rust v0.10.0 release notes"
      published: "2024-12-17"
      accessed: "2026-12-03"
      quote: "New algorithms: ML-KEM (FIPS 203), ML-DSA (FIPS 204)"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://github.com/open-quantum-safe/liboqs-rust/releases/tag/v0.10.0
    title: open-quantum-safe/liboqs-rust v0.10.0 release notes
    published: '2024-12-17'
    accessed: '2026-12-03'
    quote: 'New algorithms: ML-KEM (FIPS 203), ML-DSA (FIPS 204)'
    id: key-exchange-1
  - url: https://github.com/open-quantum-safe/liboqs-rust/releases/tag/v0.10.0
    title: open-quantum-safe/liboqs-rust v0.10.0 release notes
    published: '2024-12-17'
    accessed: '2026-12-03'
    quote: 'New algorithms: ML-KEM (FIPS 203), ML-DSA (FIPS 204)'
    id: signatures-1
  - id: oqs-native
    url: https://docs.rs/oqs/latest/oqs/
    title: oqs Rust binding
    quote: Friendly bindings to liboqs
    published: null
    accessed: '2026-12-03'
scopes:
  - id: primitive-api
    label: oqs KEM and signature binding
    operation: primitive-api
    plane: data
    applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - oqs-native
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Choose an ML-KEM mechanism supported by the liboqs build.
        basis: primary
        since_version: 0.10.0
        algorithm: ML-KEM
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Choose an ML-DSA mechanism supported by the liboqs build.
        basis: primary
        since_version: 0.10.0
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: local
        capability: key_exchange
        group: liboqs
        target: tool/liboqs
        version_constraint: liboqs build exposing the selected KEM
        applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
        feature: Native liboqs algorithm implementation
        source_refs:
          - key-exchange-1
          - oqs-native
        selection: selected
        evaluation:
          status: unresolved
          note: The Rust binding calls the native library.
---

Check the recorded algorithm, minimum version and provider for the feature you use.
