---
schema_version: 3
description: Tonic implements gRPC over HTTP/2 in Rust.
description_source: https://crates.io/api/v1/crates/tonic
latest_known_version: 0.14.11
latest_known_version_source: https://index.crates.io/to/ni/tonic
latest_known_version_checked: 2026-12-16
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: crates/tonic
id: "tonic"
name: "tonic"
kind: "package"
ecosystem: "crates"
vendor: "grpc"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  requires:
    - flag
  status: "pq-opt-in"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "Enable TLS using tonic's tls-aws-lc feature and resolve Rustls 0.23.48 or later in the 0.23 series. The AWS-LC provider then prefers the hybrid with a compatible peer."
  sources:
    - url: "https://docs.rs/crate/tonic/latest/source/Cargo.toml"
      title: "Tonic 0.14.9 published feature manifest"
      published: null
      accessed: "2026-12-03"
      quote: "tls-aws-lc = [ \"_tls-any\", \"tokio-rustls/aws-lc-rs\", ]"
    - url: "https://github.com/rustls/rustls/releases/tag/v/0.23.48"
      title: "Rustls 0.23.48 release notes"
      published: "2026-12-03"
      accessed: "2026-12-03"
      quote: "The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from rustls when TLS features are enabled."
  sources:
    - url: "https://docs.rs/crate/tonic/latest/features"
      title: "docs.rs · features"
      published: null
      accessed: "2026-12-03"
      quote: "tls-aws-lc"
summary: "With tls-aws-lc enabled and Rustls 0.23.48, Tonic prefers X25519MLKEM768 for TLS key exchange with compatible peers."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://docs.rs/crate/tonic/latest/source/Cargo.toml
    title: Tonic 0.14.9 published feature manifest
    published: null
    accessed: '2026-12-03'
    quote: tls-aws-lc = [ "_tls-any", "tokio-rustls/aws-lc-rs", ]
    id: key-exchange-1
  - url: https://github.com/rustls/rustls/releases/tag/v/0.23.48
    title: Rustls 0.23.48 release notes
    published: '2026-12-03'
    accessed: '2026-12-03'
    quote: The aws-lc-rs provider now prefers X25519MLKEM768 key exchange regardless of crate features.
    id: key-exchange-2
  - url: https://docs.rs/crate/tonic/latest/features
    title: docs.rs · features
    published: null
    accessed: '2026-12-03'
    quote: tls-aws-lc
    id: signatures-1
  - id: registry-1
    url: https://index.crates.io/to/ni/tonic
    title: tonic 0.14.9 registry dependency declaration
    quote: '"name":"tokio-rustls","req":"^0.26.1"'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: Tonic TLS with AWS-LC
    operation: tls
    plane: data
    applies_when: The gRPC client or server enables TLS through Tonic’s tls-aws-lc feature.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Enable TLS using tonic's tls-aws-lc feature and resolve Rustls 0.23.48 or later in the 0.23 series. The AWS-LC provider then prefers the hybrid with a compatible peer.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: key_exchange
        status: pq-opt-in
        note: Enable TLS using tonic's tls-aws-lc feature and resolve Rustls 0.23.48 or later in the 0.23 series. The AWS-LC provider then prefers the hybrid with a compatible peer.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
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
        group: tokio-rustls
        target: crates/tokio-rustls
        version_constraint: ^0.26.1 (optional)
        applies_when: Tonic enables the AWS-LC provider in tokio-rustls and resolves Rustls 0.23.48 or later in the 0.23 series.
        feature: Optional TLS integration
        source_refs:
          - registry-1
          - key-exchange-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 0.14.9 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: crates/async-trait
    constraint: ^0.1.85
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/axum
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/base64
    constraint: ^0.22
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/bencher
    constraint: ^0.1.5
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: build
  - target: crates/bytes
    constraint: ^1.11.1
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/flate2
    constraint: ^1.1.3
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/h2
    constraint: ^0.4.16
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/http
    constraint: ^1.1.0
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/http-body
    constraint: ^1.0.1
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/http-body-util
    constraint: ^0.1.2
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/hyper
    constraint: ^1.13.1
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/hyper-timeout
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/hyper-util
    constraint: ^0.1.12
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/percent-encoding
    constraint: ^2.3.2
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/pin-project
    constraint: ^1.1.13
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/quickcheck
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: build
  - target: crates/quickcheck_macros
    constraint: ^1.1.0
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: build
  - target: crates/rustls-native-certs
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/socket2
    constraint: ^0.6.1
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/static_assertions
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: build
  - target: crates/sync_wrapper
    constraint: ^1.0.2
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^1.48.0
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: both
  - target: crates/tokio-rustls
    constraint: ^0.26.1
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/tokio-stream
    constraint: ^0.1.18
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/tokio-util
    constraint: ^0.7.9
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/tower
    constraint: ^0.5.2
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: both
  - target: crates/tower-layer
    constraint: ^0.3.3
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/tower-service
    constraint: ^0.3.3
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/tracing
    constraint: ^0.1.44
    usage: runtime
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/webpki-roots
    constraint: ^1.0.10
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
  - target: crates/zstd
    constraint: ^0.14.3
    usage: possible
    source: https://index.crates.io/to/ni/tonic
    basis: declared
    phase: runtime
---

With tls-aws-lc enabled and Rustls 0.23.48, Tonic prefers X25519MLKEM768 for TLS key exchange with compatible peers.
