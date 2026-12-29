---
schema_version: 3
description: This Rust crate provides bindings for the liboqs cryptography library.
description_source: https://crates.io/api/v1/crates/oqs
latest_known_version: 0.11.0
latest_known_version_source: https://crates.io/api/v1/crates/oqs
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/oqs
id: "oqs"
name: "oqs"
kind: "package"
ecosystem: "crates"
vendor: "open-quantum-safe"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "0.10.0"
  algorithm: "ML-KEM"
  note: "Choose an ML-KEM mechanism supported by the liboqs build."
  sources:
    - url: "https://github.com/open-quantum-safe/liboqs-rust/releases/tag/v0.10.0"
      title: "open-quantum-safe/liboqs-rust v0.10.0 release notes"
      published: "2024-12-17"
      accessed: "2026-12-03"
      quote: "New algorithms: ML-KEM (FIPS 203), ML-DSA (FIPS 204)"
    - url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-rust/a67875eee773cf894dc355eafe74c40553ad7203/oqs/src/lib.rs"
      title: "oqs encapsulation example"
      published: null
      accessed: "2026-12-28"
      quote: "let kemalg = kem::Kem::new(kem::Algorithm::MlKem512)?;"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "0.10.0"
  algorithm: "ML-DSA"
  note: "Choose an ML-DSA mechanism supported by the liboqs build."
  sources:
    - url: "https://github.com/open-quantum-safe/liboqs-rust/releases/tag/v0.10.0"
      title: "open-quantum-safe/liboqs-rust v0.10.0 release notes"
      published: "2024-12-17"
      accessed: "2026-12-03"
      quote: "New algorithms: ML-KEM (FIPS 203), ML-DSA (FIPS 204)"
    - url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-rust/a67875eee773cf894dc355eafe74c40553ad7203/oqs/src/lib.rs"
      title: "oqs signing example"
      published: null
      accessed: "2026-12-28"
      quote: "let sigalg = sig::Sig::new(sig::Algorithm::MlDsa44)?;"
summary: "Select a KEM and a signature algorithm independently. Both must be present in the linked liboqs build."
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
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-rust/a67875eee773cf894dc355eafe74c40553ad7203/oqs/src/lib.rs"
    title: "oqs encapsulation example"
    published: null
    accessed: "2026-12-28"
    quote: "let kemalg = kem::Kem::new(kem::Algorithm::MlKem512)?;"
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs-rust/a67875eee773cf894dc355eafe74c40553ad7203/oqs/src/lib.rs"
    title: "oqs signing example"
    published: null
    accessed: "2026-12-28"
    quote: "let sigalg = sig::Sig::new(sig::Algorithm::MlDsa44)?;"
scopes:
  - id: primitive-api
    label: oqs KEM and signature binding
    operation: primitive-api
    plane: data
    applies_when: The application selects an enabled liboqs algorithm through the Rust binding, such as ML-KEM-512 for encapsulation or ML-DSA-44 for signatures.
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
          - key-exchange-setup
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Choose an ML-DSA mechanism supported by the liboqs build.
        basis: primary
        since_version: 0.10.0
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-setup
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
        applies_when: The linked liboqs build supplies the ML-KEM parameter set selected by the Rust application.
        feature: Native liboqs algorithm implementation
        source_refs:
          - key-exchange-1
          - oqs-native
        selection: selected
        evaluation:
          status: unresolved
          note: The Rust binding calls the native library.
dependencies:
  - target: crates/cstr_core
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/3/o/oqs
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/3/o/oqs
    basis: declared
    phase: runtime
  - target: crates/oqs-sys
    constraint: ^0.11.0
    usage: runtime
    source: https://index.crates.io/3/o/oqs
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/3/o/oqs
    basis: declared
    phase: runtime
---

Select a KEM and a signature algorithm independently. Both must be present in the linked liboqs build.
