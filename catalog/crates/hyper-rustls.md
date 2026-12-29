---
schema_version: 3
description: Rustls+hyper integration for pure rust HTTPS.
description_source: https://crates.io/api/v1/crates/hyper-rustls
latest_known_version: 0.27.11
latest_known_version_source: https://index.crates.io/hy/pe/hyper-rustls
latest_known_version_checked: 2026-12-16
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: crates/hyper-rustls
id: "hyper-rustls"
name: "hyper-rustls"
kind: "package"
ecosystem: "crates"
vendor: "rustls"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "With AWS-LC, Rustls 0.23.48 prefers X25519MLKEM768 regardless of features. Earlier Rustls releases and custom providers can negotiate differently."
  sources:
    - url: "https://raw.githubusercontent.com/rustls/hyper-rustls/main/Cargo.toml"
      title: "hyper-rustls package manifest"
      published: null
      accessed: "2026-12-03"
      quote: "aws-lc-rs = [\"rustls/aws_lc_rs\"]"
    - url: "https://github.com/rustls/rustls/releases/tag/v/0.23.48"
      title: "Rustls 0.23.48 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The client defers to the configured Rustls provider and features."
  sources:
    - url: "https://raw.githubusercontent.com/rustls/hyper-rustls/main/Cargo.toml"
      title: "hyper-rustls package manifest"
      published: null
      accessed: "2026-12-03"
      quote: "aws-lc-rs = [\"rustls/aws_lc_rs\"]"
summary: "The hyper-rustls HTTPS connector uses Rustls. With AWS-LC, Rustls 0.23.48 prefers X25519MLKEM768. Other provider and version combinations can differ."
last_verified: "2026-12-27"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/rustls/hyper-rustls/main/Cargo.toml
    title: hyper-rustls package manifest
    published: null
    accessed: '2026-12-03'
    quote: aws-lc-rs = ["rustls/aws_lc_rs"]
    id: key-exchange-1
  - url: https://github.com/rustls/rustls/releases/tag/v/0.23.48
    title: Rustls 0.23.48 release notes
    published: null
    accessed: '2026-12-03'
    quote: The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features.
    id: key-exchange-2
  - url: https://raw.githubusercontent.com/rustls/hyper-rustls/main/Cargo.toml
    title: hyper-rustls package manifest
    published: null
    accessed: '2026-12-03'
    quote: aws-lc-rs = ["rustls/aws_lc_rs"]
    id: signatures-1
  - id: hyper-rustls-connector
    url: https://docs.rs/hyper-rustls/0.27.11/hyper_rustls/
    title: hyper-rustls HTTPS connector
    quote: A pure-Rust HTTPS connector for hyper, based on Rustls.
    published: null
    accessed: '2026-12-27'
  - id: registry-2
    url: https://index.crates.io/hy/pe/hyper-rustls
    title: hyper-rustls 0.27.11 registry dependency declaration
    quote: '"name":"rustls","req":"^0.23"'
    published: null
    accessed: '2026-12-27'
  - id: registry-3
    url: https://index.crates.io/hy/pe/hyper-rustls
    title: hyper-rustls 0.27.11 registry dependency declaration
    quote: '"name":"tokio-rustls","req":"^0.26"'
    published: null
    accessed: '2026-12-27'
scopes:
  - id: tls
    label: hyper Rustls outbound HTTPS
    operation: tls
    plane: data
    applies_when: The Hyper client uses the hyper-rustls connector for HTTPS.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - hyper-rustls-connector
      - registry-2
      - registry-3
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: With AWS-LC, Rustls 0.23.48 prefers X25519MLKEM768 regardless of features. Earlier Rustls releases and custom providers can negotiate differently.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: rustls
        target: crates/rustls
        version_constraint: ^0.23
        applies_when: The connector uses the resolved Rustls version and selected provider to negotiate TLS.
        feature: Rustls TLS engine
        source_refs:
          - registry-2
          - hyper-rustls-connector
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.27.11 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: client
        capability: key_exchange
        group: tokio-rustls
        target: crates/tokio-rustls
        version_constraint: ^0.26
        applies_when: The asynchronous connector uses tokio-rustls for the TLS session.
        feature: Tokio TLS connector
        source_refs:
          - registry-3
          - hyper-rustls-connector
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.27.11 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: crates/cfg-if
    constraint: ^1
    usage: possible
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: build
  - target: crates/http
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
  - target: crates/http-body-util
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: build
  - target: crates/hyper
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
  - target: crates/hyper-util
    constraint: ^0.1
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: both
  - target: crates/log
    constraint: ^0.4.4
    usage: possible
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
  - target: crates/rustls
    constraint: ^0.23
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: both
  - target: crates/rustls-native-certs
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
  - target: crates/rustls-platform-verifier
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: both
  - target: crates/tokio-rustls
    constraint: ^0.26
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
  - target: crates/tower-service
    constraint: ^0.3
    usage: runtime
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
  - target: crates/webpki-roots
    constraint: ^1
    usage: possible
    source: https://index.crates.io/hy/pe/hyper-rustls
    basis: declared
    phase: runtime
statement_hosts:
  - github.com/rustls
statements:
  - url: https://github.com/rustls/hyper-rustls/releases/tag/v/0.27.11
    title: hyper-rustls 0.27.11 deprecates implicit provider selection
    publisher: hyper-rustls
    kind: release-notes
    published: null
    accessed: 2026-12-19
    quote: "this release deprecates API that depends on implicit CryptoProvider selection, because the ring provider does not support post-quantum algorithms."
---

The hyper-rustls HTTPS connector uses Rustls. With AWS-LC, Rustls 0.23.48 prefers X25519MLKEM768. Other provider and version combinations can differ.

hyper-rustls 0.27.11 deprecates APIs that rely on implicit provider selection because ring lacks post-quantum support.

## Official statements

- [hyper-rustls 0.27.11 deprecates implicit provider selection](<https://github.com/rustls/hyper-rustls/releases/tag/v/0.27.11>) · read 2026-12-19
