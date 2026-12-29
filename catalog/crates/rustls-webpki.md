---
schema_version: 3
description: Web PKI X.509 Certificate Verification.
description_source: https://crates.io/api/v1/crates/rustls-webpki
latest_known_version: 0.103.17
latest_known_version_source: https://crates.io/api/v1/crates/rustls-webpki
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/rustls-webpki
dependencies:
  - target: crates/aws-lc-rs
    constraint: ^1.18
    usage: possible
    source: https://index.crates.io/ru/st/rustls-webpki
    basis: declared
    phase: runtime
  - target: crates/base64
    constraint: ^0.23
    usage: possible
    source: https://index.crates.io/ru/st/rustls-webpki
    basis: declared
    phase: build
  - target: crates/bencher
    constraint: ^0.1.5
    usage: possible
    source: https://index.crates.io/ru/st/rustls-webpki
    basis: declared
    phase: build
  - target: crates/bzip2
    constraint: ^0.6
    usage: possible
    source: https://index.crates.io/ru/st/rustls-webpki
    basis: declared
    phase: build
  - target: crates/once_cell
    constraint: ^1.17.2
    usage: possible
    source: https://index.crates.io/ru/st/rustls-webpki
    basis: declared
    phase: build
  - target: crates/rcgen
    constraint: ^0.14.2
    usage: possible
    source: https://index.crates.io/ru/st/rustls-webpki
    basis: declared
    phase: build
  - target: crates/ring
    constraint: ^0.17
    usage: possible
    source: https://index.crates.io/ru/st/rustls-webpki
    basis: declared
    phase: runtime
  - target: crates/rustls-pki-types
    constraint: ^1.12
    usage: runtime
    source: https://index.crates.io/ru/st/rustls-webpki
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/ru/st/rustls-webpki
    basis: declared
    phase: build
  - target: crates/serde_json
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/ru/st/rustls-webpki
    basis: declared
    phase: build
  - target: crates/untrusted
    constraint: ^0.9
    usage: runtime
    source: https://index.crates.io/ru/st/rustls-webpki
    basis: declared
    phase: runtime
  - target: crates/x509-parser
    constraint: ^0.18.1
    usage: possible
    source: https://index.crates.io/ru/st/rustls-webpki
    basis: declared
    phase: build
id: "rustls-webpki"
name: "rustls-webpki"
kind: "package"
ecosystem: "crates"
vendor: "rustls"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/rustls-webpki"
      title: "crates.io publisher metadata for rustls-webpki"
      published: null
      accessed: "2026-12-03"
      quote: "Web PKI X.509 Certificate Verification."
signatures:
  status: "pq-opt-in"
  requires: [flag]
  since_version: "0.103.4"
  algorithm: "ML-DSA"
  note: "First verified behind aws-lc-rs-unstable. The 0.103.14 release supports the stable provider APIs."
  sources:
    - url: "https://github.com/rustls/webpki/releases/tag/v%2F0.103.4"
      title: "rustls/webpki v/0.103.4 release notes"
      published: "2025-07-10"
      accessed: "2026-12-03"
      quote: "Add unstable support for the post-quantum ML-DSA signature algorithms when using aws-lc-rs."
    - url: "https://github.com/rustls/webpki/releases/tag/v/0.103.14"
      title: "rustls-webpki 0.103.14 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "Support stable ML-DSA"
    - url: "https://raw.githubusercontent.com/rustls/webpki/7d4f8d83cc13d3f4169ef774aebb6319a376e000/src/lib.rs"
      title: "rustls-webpki verification algorithms by Cargo feature"
      published: null
      accessed: "2026-12-28"
      quote: "#[cfg(feature = \"aws-lc-rs\")]\n    aws_lc_rs::ML_DSA_44,\n    #[cfg(feature = \"aws-lc-rs\")]\n    aws_lc_rs::ML_DSA_65,\n    #[cfg(feature = \"aws-lc-rs\")]\n    aws_lc_rs::ML_DSA_87,"
summary: "Enable the aws-lc-rs feature for ML-DSA certificate signature verification. The verifier does not issue certificates."
last_verified: "2026-12-13"
confidence: "primary"
statement_hosts:
  - "github.com/rustls"
statements:
  - url: "https://github.com/rustls/webpki/releases/tag/v%2F0.103.4"
    title: "Release 0.103.4 · rustls/webpki"
    publisher: "rustls"
    published: "2025-07-10"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Add unstable support for the post-quantum ML-DSA signature algorithms when using aws-lc-rs."
headline_scope: certificate-signing
scope_sources:
  - url: https://crates.io/api/v1/crates/rustls-webpki
    title: crates.io publisher metadata for rustls-webpki
    published: null
    accessed: '2026-12-03'
    quote: Web PKI X.509 Certificate Verification.
    id: key-exchange-1
  - url: https://github.com/rustls/webpki/releases/tag/v%2F0.103.4
    title: rustls/webpki v/0.103.4 release notes
    published: '2025-07-10'
    accessed: '2026-12-03'
    quote: Add unstable support for the post-quantum ML-DSA signature algorithms when using aws-lc-rs.
    id: signatures-1
  - url: https://github.com/rustls/webpki/releases/tag/v/0.103.14
    title: rustls-webpki 0.103.14 release notes
    published: null
    accessed: '2026-12-03'
    quote: Support stable ML-DSA
    id: signatures-2
  - id: registry-1
    url: https://index.crates.io/ru/st/rustls-webpki
    title: rustls-webpki 0.103.17 registry dependency declaration
    quote: '"name":"aws-lc-rs","req":"^1.18"'
    published: null
    accessed: '2026-12-03'
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/rustls/webpki/7d4f8d83cc13d3f4169ef774aebb6319a376e000/src/lib.rs"
    title: "rustls-webpki verification algorithms by Cargo feature"
    published: null
    accessed: "2026-12-28"
    quote: "#[cfg(feature = \"aws-lc-rs\")]\n    aws_lc_rs::ML_DSA_44,\n    #[cfg(feature = \"aws-lc-rs\")]\n    aws_lc_rs::ML_DSA_65,\n    #[cfg(feature = \"aws-lc-rs\")]\n    aws_lc_rs::ML_DSA_87,"
scopes:
  - id: certificate-signing
    label: WebPKI certificate verification
    operation: certificate-signing
    plane: data
    applies_when: The certificate verifier enables the AWS-LC provider and accepts ML-DSA signatures.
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
        status: pq-opt-in
        note: First verified behind aws-lc-rs-unstable. The 0.103.14 release supports the stable provider APIs.
        basis: primary
        since_version: 0.103.4
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: signatures
        group: aws-lc-rs
        target: crates/aws-lc-rs
        version_constraint: ^1.18 (optional)
        applies_when: The build selects aws-lc-rs for ML-DSA verification. Version 0.103.14 of rustls-webpki supports its stable APIs.
        feature: Provider for ML-DSA signature verification
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 0.103.17 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Enable the aws-lc-rs feature for ML-DSA certificate signature verification. The verifier does not issue certificates.

## Official statements

- [Release 0.103.4 · rustls/webpki](<https://github.com/rustls/webpki/releases/tag/v%2F0.103.4>) · 2025-07-10
