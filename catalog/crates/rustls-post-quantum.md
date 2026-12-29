---
schema_version: 3
description: This Rust crate adds key exchange algorithms to the rustls TLS library.
description_source: https://crates.io/api/v1/crates/rustls-post-quantum
latest_known_version: 0.2.4
latest_known_version_source: https://crates.io/api/v1/crates/rustls-post-quantum
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/rustls-post-quantum
id: "rustls-post-quantum"
name: "rustls-post-quantum"
kind: "package"
ecosystem: "crates"
vendor: "rustls"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "0.2.0"
  algorithm: "X25519MLKEM768 and ML-KEM-768"
  note: "Select the provider for earlier versions. Since rustls 0.23.22 the ML-KEM groups live in rustls itself. Its prefer-post-quantum feature controls ordering. Version 0.1.0 of this extension used draft Kyber."
  sources:
    - url: "https://github.com/rustls/rustls/releases/tag/rustls-post-quantum-v%2F0.2.0"
      title: "rustls/rustls rustls-post-quantum-v/0.2.0 release notes"
      published: "2024-12-11"
      accessed: "2026-12-03"
      quote: "Support MLKEM768 separately"
    - url: "https://raw.githubusercontent.com/rustls/rustls/9198bbd1446ee1b4ef3fd6fcf27d421c40080c61/rustls-post-quantum/README.md"
      title: "rustls migration of the ML-KEM key exchanges"
      published: null
      accessed: "2026-12-28"
      quote: "Before rustls 0.23.22, this crate additionally provided support for the ML-KEM key exchange\n(both \"pure\" and hybrid variants), but these have been moved to the rustls crate itself."
    - url: "https://raw.githubusercontent.com/rustls/rustls/9198bbd1446ee1b4ef3fd6fcf27d421c40080c61/rustls-post-quantum/src/lib.rs"
      title: "rustls-post-quantum provider constructor"
      published: null
      accessed: "2026-12-28"
      quote: "pub fn provider() -> CryptoProvider {"
    - url: "https://raw.githubusercontent.com/rustls/rustls/9198bbd1446ee1b4ef3fd6fcf27d421c40080c61/rustls-post-quantum/README.md"
      title: "rustls key exchange preference feature"
      published: null
      accessed: "2026-12-28"
      quote: "In rustls 0.23.22 and later, you can use rustls' `prefer-post-quantum` feature to determine\nwhether the ML-KEM key exchange is preferred over non-post-quantum key exchanges."
signatures:
  status: "pq-opt-in"
  requires: [flag, preview]
  since_version: "0.2.3"
  algorithm: "ML-DSA"
  note: "Experimental ML-DSA verification arrived in 0.2.3. Signing followed in 0.2.4 with aws-lc-rs-unstable."
  sources:
    - url: "https://github.com/rustls/rustls/releases/tag/rustls-post-quantum-v%2F0.2.4"
      title: "rustls/rustls rustls-post-quantum-v/0.2.4 release notes"
      published: "2025-09-23"
      accessed: "2026-12-03"
      quote: "Support using ML-DSA keys for signing when the aws-lc-rs-unstable feature is enabled."
    - url: "https://github.com/rustls/rustls/releases/tag/rustls-post-quantum-v/0.2.3"
      title: "rustls-post-quantum 0.2.3 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "Add unstable support for verifying experimental post-quantum ML-DSA signature schemes."
    - url: "https://raw.githubusercontent.com/rustls/rustls/9198bbd1446ee1b4ef3fd6fcf27d421c40080c61/rustls-post-quantum/README.md"
      title: "rustls-post-quantum experimental signature feature"
      published: null
      accessed: "2026-12-28"
      quote: "`aws-lc-rs-unstable`: adds support for three variants of the experimental ML-DSA signature\n  algorithm."
summary: "Use rustls itself for ML-KEM from 0.23.22. The extension provides experimental ML-DSA through a separate feature."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "github.com/rustls"
statements:
  - url: "https://github.com/rustls/rustls/releases/tag/rustls-post-quantum-v%2F0.2.4"
    title: "Release rustls-post-quantum 0.2.4 · rustls/rustls"
    publisher: "rustls"
    published: null
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "Support using ML-DSA keys for signing when the aws-lc-rs-unstable feature is enabled."
headline_scope: tls
scope_sources:
  - url: https://github.com/rustls/rustls/releases/tag/rustls-post-quantum-v%2F0.2.0
    title: rustls/rustls rustls-post-quantum-v/0.2.0 release notes
    published: '2024-12-11'
    accessed: '2026-12-03'
    quote: Support MLKEM768 separately
    id: key-exchange-1
  - url: https://github.com/rustls/rustls/releases/tag/rustls-post-quantum-v%2F0.2.4
    title: rustls/rustls rustls-post-quantum-v/0.2.4 release notes
    published: '2025-09-23'
    accessed: '2026-12-03'
    quote: Support using ML-DSA keys for signing when the aws-lc-rs-unstable feature is enabled.
    id: signatures-1
  - url: https://github.com/rustls/rustls/releases/tag/rustls-post-quantum-v/0.2.3
    title: rustls-post-quantum 0.2.3 release notes
    published: null
    accessed: '2026-12-03'
    quote: Add unstable support for verifying experimental post-quantum ML-DSA signature schemes.
    id: signatures-2
  - id: registry-1
    url: https://index.crates.io/ru/st/rustls-post-quantum
    title: rustls-post-quantum 0.2.4 registry dependency declaration
    quote: '"name":"aws-lc-rs","req":"^1.14"'
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://index.crates.io/ru/st/rustls-post-quantum
    title: rustls-post-quantum 0.2.4 registry dependency declaration
    quote: '"name":"rustls","req":"^0.23.30"'
    published: null
    accessed: '2026-12-03'
  - id: registry-3
    url: https://index.crates.io/ru/st/rustls-post-quantum
    title: rustls-post-quantum 0.2.4 registry dependency declaration
    quote: '"name":"webpki","req":"^0.103.5"'
    published: null
    accessed: '2026-12-03'
  - id: "key-exchange-setup"
    url: "https://raw.githubusercontent.com/rustls/rustls/9198bbd1446ee1b4ef3fd6fcf27d421c40080c61/rustls-post-quantum/README.md"
    title: "rustls migration of the ML-KEM key exchanges"
    published: null
    accessed: "2026-12-28"
    quote: "Before rustls 0.23.22, this crate additionally provided support for the ML-KEM key exchange\n(both \"pure\" and hybrid variants), but these have been moved to the rustls crate itself."
  - id: "key-exchange-setup-2"
    url: "https://raw.githubusercontent.com/rustls/rustls/9198bbd1446ee1b4ef3fd6fcf27d421c40080c61/rustls-post-quantum/src/lib.rs"
    title: "rustls-post-quantum provider constructor"
    published: null
    accessed: "2026-12-28"
    quote: "pub fn provider() -> CryptoProvider {"
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/rustls/rustls/9198bbd1446ee1b4ef3fd6fcf27d421c40080c61/rustls-post-quantum/README.md"
    title: "rustls-post-quantum experimental signature feature"
    published: null
    accessed: "2026-12-28"
    quote: "`aws-lc-rs-unstable`: adds support for three variants of the experimental ML-DSA signature\n  algorithm."
  - id: "key-exchange-setup-3"
    url: "https://raw.githubusercontent.com/rustls/rustls/9198bbd1446ee1b4ef3fd6fcf27d421c40080c61/rustls-post-quantum/README.md"
    title: "rustls key exchange preference feature"
    published: null
    accessed: "2026-12-28"
    quote: "In rustls 0.23.22 and later, you can use rustls' `prefer-post-quantum` feature to determine\nwhether the ML-KEM key exchange is preferred over non-post-quantum key exchanges."
scopes:
  - id: tls
    label: Explicit Rustls post-quantum provider
    operation: tls
    plane: data
    applies_when: The application selects the provider for ML-KEM key exchange before rustls 0.23.22 or enables its experimental ML-DSA signature support.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
      - registry-1
      - registry-2
      - registry-3
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: "Select the provider for earlier versions. Since rustls 0.23.22 the ML-KEM groups live in rustls itself. Its prefer-post-quantum feature controls ordering. Version 0.1.0 of this extension used draft Kyber."
        basis: primary
        since_version: 0.2.0
        algorithm: X25519MLKEM768 and ML-KEM-768
        source_refs:
          - key-exchange-1
          - key-exchange-setup
          - key-exchange-setup-2
          - key-exchange-setup-3
      - role: client
        capability: signatures
        status: pq-opt-in
        note: Experimental ML-DSA verification arrived in 0.2.3. Signing followed in 0.2.4 with aws-lc-rs-unstable.
        basis: primary
        since_version: 0.2.3
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: "Select the provider for earlier versions. Since rustls 0.23.22 the ML-KEM groups live in rustls itself. Its prefer-post-quantum feature controls ordering. Version 0.1.0 of this extension used draft Kyber."
        basis: primary
        since_version: 0.2.0
        algorithm: X25519MLKEM768 and ML-KEM-768
        source_refs:
          - key-exchange-1
          - key-exchange-setup
          - key-exchange-setup-2
          - key-exchange-setup-3
      - role: server
        capability: signatures
        status: pq-opt-in
        note: Experimental ML-DSA verification arrived in 0.2.3. Signing followed in 0.2.4 with aws-lc-rs-unstable.
        basis: primary
        since_version: 0.2.3
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: aws-lc-rs
        target: crates/aws-lc-rs
        version_constraint: ^1.14
        applies_when: The selected Rustls provider uses aws-lc-rs for ML-KEM key exchange.
        feature: KEM operations used by the Rustls provider
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.2.4 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: client
        capability: key_exchange
        group: rustls
        target: crates/rustls
        version_constraint: ^0.23.30
        applies_when: The application installs the provider in Rustls for ML-KEM key exchange. From 0.23.22, Rustls includes these groups itself.
        feature: TLS integration for the provider
        source_refs:
          - registry-2
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.2.4 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-3
        role: client
        capability: signatures
        group: rustls-webpki
        target: crates/rustls-webpki
        version_constraint: ^0.103.5
        applies_when: The application uses rustls-webpki through the provider to verify ML-DSA certificate signatures.
        feature: ML-DSA certificate signature verification
        source_refs:
          - registry-3
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.2.4 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: crates/aws-lc-rs
    constraint: ^1.14
    usage: runtime
    source: https://index.crates.io/ru/st/rustls-post-quantum
    basis: declared
    phase: runtime
  - target: crates/criterion
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/ru/st/rustls-post-quantum
    basis: declared
    phase: build
  - target: crates/env_logger
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/ru/st/rustls-post-quantum
    basis: declared
    phase: build
  - target: crates/rcgen
    constraint: ^0.14.4
    usage: possible
    source: https://index.crates.io/ru/st/rustls-post-quantum
    basis: declared
    phase: build
  - target: crates/rustls
    constraint: ^0.23.30
    usage: runtime
    source: https://index.crates.io/ru/st/rustls-post-quantum
    basis: declared
    phase: runtime
  - target: crates/rustls-webpki
    constraint: ^0.103.5
    usage: runtime
    source: https://index.crates.io/ru/st/rustls-post-quantum
    basis: declared
    phase: runtime
  - target: crates/webpki-roots
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ru/st/rustls-post-quantum
    basis: declared
    phase: build
---

Use rustls itself for ML-KEM from 0.23.22. The extension provides experimental ML-DSA through a separate feature.

## Official statements

- [Release rustls-post-quantum 0.2.4 · rustls/rustls](<https://github.com/rustls/rustls/releases/tag/rustls-post-quantum-v%2F0.2.4>) · read 2026-12-03
