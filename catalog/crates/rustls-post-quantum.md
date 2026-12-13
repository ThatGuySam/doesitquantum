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
  since_version: "0.2.0"
  algorithm: "X25519MLKEM768 and ML-KEM-768"
  note: "Select the provider. The earlier 0.1.0 release used draft Kyber."
  sources:
    - url: "https://github.com/rustls/rustls/releases/tag/rustls-post-quantum-v%2F0.2.0"
      title: "rustls/rustls rustls-post-quantum-v/0.2.0 release notes"
      published: "2024-12-11"
      accessed: "2026-12-03"
      quote: "Support MLKEM768 separately"
signatures:
  status: "pq-opt-in"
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
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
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
scopes:
  - id: tls
    label: Explicit Rustls post-quantum provider
    operation: tls
    plane: data
    applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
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
        note: Select the provider. The earlier 0.1.0 release used draft Kyber.
        basis: primary
        since_version: 0.2.0
        algorithm: X25519MLKEM768 and ML-KEM-768
        source_refs:
          - key-exchange-1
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
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: Select the provider. The earlier 0.1.0 release used draft Kyber.
        basis: primary
        since_version: 0.2.0
        algorithm: X25519MLKEM768 and ML-KEM-768
        source_refs:
          - key-exchange-1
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
        applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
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
        applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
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
        applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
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

Check the recorded algorithm, minimum version and provider for the feature you use.

## Official statements

- [Release rustls-post-quantum 0.2.4 · rustls/rustls](<https://github.com/rustls/rustls/releases/tag/rustls-post-quantum-v%2F0.2.4>) · read 2026-12-03
