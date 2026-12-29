---
schema_version: 3
description: Higher level HTTP client library.
description_source: https://crates.io/api/v1/crates/reqwest
latest_known_version: 0.13.5
latest_known_version_source: https://crates.io/api/v1/crates/reqwest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: crates/reqwest
id: "reqwest"
name: "reqwest"
kind: "package"
ecosystem: "crates"
vendor: "seanmonstar"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "Reqwest 0.13.5 defaults to Rustls. Its rustls feature enables AWS-LC and rustls-platform-verifier. The resolved feature set and TLS provider determine whether the hybrid is preferred."
  sources:
    - url: "https://docs.rs/reqwest/0.13.5/reqwest/tls/"
      title: "reqwest 0.13.5 TLS documentation"
      published: null
      accessed: "2026-12-03"
      quote: "uses rustls"
    - url: https://raw.githubusercontent.com/seanmonstar/reqwest/v0.13.5/Cargo.toml
      title: reqwest 0.13.5 TLS feature definitions
      published: null
      accessed: 2026-12-27
      quote: "rustls = [\"__rustls-aws-lc-rs\", \"dep:rustls-platform-verifier\", \"__rustls\"]"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from rustls or native-tls depending on version and features."
  sources:
    - url: "https://docs.rs/crate/reqwest/latest/features"
      title: "docs.rs · features"
      published: null
      accessed: "2026-12-03"
      quote: "rustls"
summary: "Reqwest 0.13.5 defaults to Rustls. The selected TLS backend, provider and resolved crate versions determine whether the client prefers hybrid key exchange."
last_verified: "2026-12-27"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://docs.rs/reqwest/0.13.5/reqwest/tls/
    title: reqwest 0.13.5 TLS documentation
    published: null
    accessed: '2026-12-03'
    quote: uses rustls
    id: key-exchange-1
  - url: https://docs.rs/crate/reqwest/latest/features
    title: docs.rs · features
    published: null
    accessed: '2026-12-03'
    quote: rustls
    id: signatures-1
  - id: registry-1
    url: https://index.crates.io/re/qw/reqwest
    title: reqwest 0.13.5 registry dependency declaration
    quote: '"name":"rustls","req":"^0.23.4"'
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://index.crates.io/re/qw/reqwest
    title: reqwest 0.13.5 registry dependency declaration
    quote: '"name":"native-tls-crate","req":"^0.2.16"'
    published: null
    accessed: '2026-12-03'
  - id: reqwest-features
    url: https://raw.githubusercontent.com/seanmonstar/reqwest/v0.13.5/Cargo.toml
    title: reqwest 0.13.5 TLS feature definitions
    published: null
    accessed: '2026-12-27'
    quote: 'rustls = ["__rustls-aws-lc-rs", "dep:rustls-platform-verifier", "__rustls"]'
scopes:
  - id: tls
    label: Reqwest outbound HTTPS
    operation: tls
    plane: data
    applies_when: The application sends HTTPS requests through Reqwest.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
      - registry-2
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: Reqwest 0.13.5 defaults to Rustls. Its rustls feature enables AWS-LC and rustls-platform-verifier. The resolved feature set and TLS provider determine whether the hybrid is preferred.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - reqwest-features
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: reqwest-tls
        target: crates/rustls
        version_constraint: ^0.23.4 (optional)
        applies_when: The build selects the Rustls backend. The rustls feature in Reqwest 0.13.5 enables AWS-LC.
        feature: Default Rustls TLS path
        source_refs:
          - registry-1
          - key-exchange-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.13.5 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: client
        capability: key_exchange
        group: reqwest-tls
        target: crates/native-tls
        version_constraint: ^0.2.16 (optional)
        applies_when: The build selects native-tls for HTTPS connections.
        feature: Alternate native TLS path
        source_refs:
          - registry-2
          - signatures-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 0.13.5 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: crates/base64
    constraint: ^0.23
    usage: runtime
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/brotli
    constraint: ^8
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/bytes
    constraint: ^1.2
    usage: runtime
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/cookie
    constraint: ^0.18.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/cookie_store
    constraint: ^0.22.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/doc-comment
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/encoding_rs
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/env_logger
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/flate2
    constraint: ^1.0.13
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/futures-channel
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/futures-core
    constraint: ^0.3.28
    usage: runtime
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/futures-util
    constraint: ^0.3.28
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/futures-util
    constraint: ^0.3.28
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/h2
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/h3
    constraint: ^0.0.8
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/h3-quinn
    constraint: ^0.0.10
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/hickory-resolver
    constraint: ^0.26
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/http
    constraint: ^1.1
    usage: runtime
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/http-body
    constraint: ^1
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/http-body-util
    constraint: ^0.1.2
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/hyper
    constraint: ^1.1
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/hyper
    constraint: ^1.1.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/hyper-rustls
    constraint: ^0.27.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/hyper-tls
    constraint: ^0.6
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/hyper-util
    constraint: ^0.1.12
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: both
  - target: crates/js-sys
    constraint: ^0.3.77
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/log
    constraint: ^0.4.17
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/mime
    constraint: ^0.3.16
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/mime_guess
    constraint: ^2.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/native-tls
    constraint: ^0.2.16
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/num_cpus
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/once_cell
    constraint: ^1.18
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/percent-encoding
    constraint: ^2.3
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/pin-project-lite
    constraint: ^0.2.11
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/quinn
    constraint: ^0.11.1
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/rustls
    constraint: ^0.23.4
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/rustls-pki-types
    constraint: ^1.9.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/rustls-platform-verifier
    constraint: ">=0.6.0, <0.8.0"
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/serde_json
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/serde_urlencoded
    constraint: ^0.7.1
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/sync_wrapper
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: both
  - target: crates/tokio-native-tls
    constraint: ^0.3.0
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/tokio-rustls
    constraint: ^0.26
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/tokio-util
    constraint: ^0.7.9
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/tower
    constraint: ^0.5.2
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/tower
    constraint: ^0.5.2
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/tower-http
    constraint: ^0.6.8
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/tower-service
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/url
    constraint: ^2.4
    usage: runtime
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/wasm-bindgen
    constraint: ^0.2.89
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: both
  - target: crates/wasm-bindgen-futures
    constraint: ^0.4.18
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/wasm-bindgen-test
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
  - target: crates/wasm-streams
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/web-sys
    constraint: ^0.3.28
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: runtime
  - target: crates/zstd
    constraint: ^0.13
    usage: possible
    source: https://index.crates.io/re/qw/reqwest
    basis: declared
    phase: build
---

Reqwest 0.13.5 defaults to Rustls. The selected TLS backend, provider and resolved crate versions determine whether the client prefers hybrid key exchange.
