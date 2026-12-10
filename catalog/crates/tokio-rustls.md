---
schema_version: 3
description: Asynchronous TLS/SSL streams for Tokio using Rustls.
description_source: https://crates.io/api/v1/crates/tokio-rustls
latest_known_version: 0.26.6
latest_known_version_source: https://crates.io/api/v1/crates/tokio-rustls
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: crates/tokio-rustls
id: "tokio-rustls"
name: "tokio-rustls"
kind: "package"
ecosystem: "crates"
vendor: "rustls"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Tokio Rustls wraps a configurable Rustls provider."
  sources:
    - url: "https://raw.githubusercontent.com/rustls/tokio-rustls/main/README.md"
      title: "Tokio Rustls README"
      published: null
      accessed: "2026-12-03"
      quote: "use tokio_rustls::rustls::crypto::aws_lc_rs::default_provider;"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Tokio Rustls wraps a configurable Rustls provider."
  sources:
    - url: "https://raw.githubusercontent.com/rustls/tokio-rustls/main/README.md"
      title: "Tokio Rustls README"
      published: null
      accessed: "2026-12-03"
      quote: "use tokio_rustls::rustls::crypto::aws_lc_rs::default_provider;"
summary: "Check rustls and its selected crypto provider for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/rustls/tokio-rustls/main/README.md
    title: Tokio Rustls README
    published: null
    accessed: '2026-12-03'
    quote: use tokio_rustls::rustls::crypto::aws_lc_rs::default_provider;
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/rustls/tokio-rustls/main/README.md
    title: Tokio Rustls README
    published: null
    accessed: '2026-12-03'
    quote: use tokio_rustls::rustls::crypto::aws_lc_rs::default_provider;
    id: signatures-1
  - id: registry-1
    url: https://index.crates.io/to/ki/tokio-rustls
    title: tokio-rustls 0.26.6 registry dependency declaration
    quote: '"name":"rustls","req":"^0.23.27"'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Tokio Rustls TLS connector or acceptor
    operation: tls
    plane: data
    applies_when: Check rustls and its selected crypto provider for the effective algorithms.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Tokio Rustls wraps a configurable Rustls provider.
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: unknown
        note: Tokio Rustls wraps a configurable Rustls provider.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: rustls
        target: crates/rustls
        version_constraint: ^0.23.27
        applies_when: Check rustls and its selected crypto provider for the effective algorithms.
        feature: TLS protocol and provider selection
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.26.6 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: crates/rustls
    constraint: ^0.23.27
    usage: runtime
    source: https://index.crates.io/to/ki/tokio-rustls
    basis: declared
  - target: crates/tokio
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/to/ki/tokio-rustls
    basis: declared
---

Check rustls and its selected crypto provider for the effective algorithms.
