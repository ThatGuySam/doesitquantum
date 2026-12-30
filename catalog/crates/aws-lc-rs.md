---
schema_version: 3
description: Aws-lc-rs is a cryptographic library using AWS-LC for its cryptographic operations.
description_source: https://crates.io/api/v1/crates/aws-lc-rs
latest_known_version: 1.20.0
latest_known_version_source: https://index.crates.io/aw/s-/aws-lc-rs
latest_known_version_checked: 2026-12-30
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/aws-lc-rs
id: "aws-lc-rs"
name: "aws-lc-rs"
kind: "package"
ecosystem: "crates"
vendor: "aws"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  requires:
    - api-call
  status: "pq-opt-in"
  since_version: "1.10.0"
  algorithm: "ML-KEM"
  note: "Use the KEM API. It stabilized in 1.12.0."
  sources:
    - url: "https://github.com/aws/aws-lc-rs/releases/tag/v1.10.0"
      title: "aws/aws-lc-rs v1.10.0 release notes"
      published: "2024-10-03"
      accessed: "2026-12-03"
      quote: "Added support for ML-KEM 512, 768, and 1024"
    - url: "https://github.com/aws/aws-lc-rs/releases/tag/v1.12.0"
      title: "AWS-LC Rust 1.12.0 release notes"
      published: null
      accessed: "2026-12-13"
      quote: "The APIs for ML-KEM, kbkdf and sskdf are now stable"
signatures:
  requires:
    - api-call
  status: "pq-opt-in"
  since_version: "1.13.0"
  algorithm: "ML-DSA"
  note: "The ML-DSA APIs shipped in the unstable module in 1.13.0 and stabilized in 1.18.0. Version 1.20.0 adds context strings behind the unstable feature flag. It also adds an API to retrieve the ML-DSA private key seed."
  sources:
    - url: "https://github.com/aws/aws-lc-rs/releases/tag/v1.13.0"
      title: "aws/aws-lc-rs v1.13.0 release notes"
      published: "2025-04-01"
      accessed: "2026-12-13"
      quote: "ML-DSA support in unstable module"
    - url: "https://github.com/aws/aws-lc-rs/releases/tag/v1.18.0"
      title: "AWS-LC Rust 1.18.0 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "The ML-DSA signature APIs are now stable"
    - url: "https://github.com/aws/aws-lc-rs/releases/tag/v1.20.0"
      title: "AWS-LC Rust 1.20.0 release notes"
      published: null
      accessed: "2026-12-13"
      quote: "Add ML-DSA signature context strings behind the \"unstable\" feature flag"
    - url: https://github.com/aws/aws-lc-rs/releases/tag/v1.20.0
      title: "aws-lc-rs 1.20.0 release notes"
      published: null
      accessed: 2026-12-30
      quote: "Add API to retrieve the ML-DSA private key seed"
summary: "Applications can select ML-KEM for key encapsulation and ML-DSA for signatures. The APIs became stable in aws-lc-rs 1.12.0 and 1.18.0 respectively."
last_verified: "2026-12-30"
confidence: "primary"
statement_hosts:
  - "github.com/aws"
statements:
  - url: "https://github.com/aws/aws-lc-rs/releases/tag/v1.18.0"
    title: "AWS-LC for Rust 1.18.0 release notes"
    published: "2026-08-07"
    accessed: "2026-12-03"
    quote: "The ML-DSA signature APIs are now stable"
    publisher: "AWS"
    kind: "release-notes"
  - url: "https://github.com/aws/aws-lc-rs/releases/tag/v1.10.0"
    title: "Release aws-lc-rs v1.10.0 · aws/aws-lc-rs"
    publisher: "aws"
    published: "2024-10-03"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Added support for ML-KEM 512, 768, and 1024"
headline_scope: primitive-api
scope_sources:
  - url: https://github.com/aws/aws-lc-rs/releases/tag/v1.10.0
    title: aws/aws-lc-rs v1.10.0 release notes
    published: '2024-10-03'
    accessed: '2026-12-03'
    quote: Added support for ML-KEM 512, 768, and 1024
    id: key-exchange-1
  - url: https://github.com/aws/aws-lc-rs/releases/tag/v1.13.0
    title: aws/aws-lc-rs v1.13.0 release notes
    published: '2025-04-01'
    accessed: '2026-12-13'
    quote: ML-DSA support in unstable module
    id: signatures-1
  - url: https://github.com/aws/aws-lc-rs/releases/tag/v1.18.0
    title: AWS-LC Rust 1.18.0 release notes
    published: null
    accessed: '2026-12-03'
    quote: The ML-DSA signature APIs are now stable
    id: signatures-2
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: The application calls the ML-KEM or ML-DSA API in aws-lc-rs.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Use the KEM API. It stabilized in 1.12.0.
        basis: primary
        since_version: 1.10.0
        algorithm: ML-KEM
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: pq-opt-in
        note: The ML-DSA APIs shipped in the unstable module in 1.13.0 and stabilized in 1.18.0. Version 1.20.0 adds context strings behind the unstable feature flag. It also adds an API to retrieve the ML-DSA private key seed.
        basis: primary
        since_version: 1.13.0
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: crates/aws-lc-fips-sys
    constraint: ^0.14.5
    usage: possible
    source: https://index.crates.io/aw/s-/aws-lc-rs
    basis: declared
    phase: runtime
  - target: crates/aws-lc-sys
    constraint: ^0.48.0
    usage: possible
    source: https://index.crates.io/aw/s-/aws-lc-rs
    basis: declared
    phase: runtime
  - target: crates/clap
    constraint: ^4.4
    usage: possible
    source: https://index.crates.io/aw/s-/aws-lc-rs
    basis: declared
    phase: build
  - target: crates/hex
    constraint: ^0.4.3
    usage: possible
    source: https://index.crates.io/aw/s-/aws-lc-rs
    basis: declared
    phase: build
  - target: crates/lazy_static
    constraint: ^1.5.0
    usage: possible
    source: https://index.crates.io/aw/s-/aws-lc-rs
    basis: declared
    phase: build
  - target: crates/paste
    constraint: ^1.0.15
    usage: possible
    source: https://index.crates.io/aw/s-/aws-lc-rs
    basis: declared
    phase: build
  - target: crates/regex
    constraint: ^1.11.1
    usage: possible
    source: https://index.crates.io/aw/s-/aws-lc-rs
    basis: declared
    phase: build
  - target: crates/untrusted
    constraint: ^0.7.1
    usage: possible
    source: https://index.crates.io/aw/s-/aws-lc-rs
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1.8.1
    usage: runtime
    source: https://index.crates.io/aw/s-/aws-lc-rs
    basis: declared
    phase: runtime
---

Applications can select ML-KEM for key encapsulation and ML-DSA for signatures. The APIs became stable in aws-lc-rs 1.12.0 and 1.18.0 respectively.

## Official statements

- [AWS-LC for Rust 1.18.0 release notes](<https://github.com/aws/aws-lc-rs/releases/tag/v1.18.0>) · 2026-08-07
- [Release aws-lc-rs v1.10.0 · aws/aws-lc-rs](<https://github.com/aws/aws-lc-rs/releases/tag/v1.10.0>) · 2024-10-03
