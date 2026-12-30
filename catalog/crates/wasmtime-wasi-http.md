---
schema_version: 3
description: The Wasmtime WASI HTTP host can send guest HTTPS requests through Tokio Rustls.
description_source: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v52.0.1/crates/wasi-http/src/default_send_request.rs
latest_known_version: 52.0.1
latest_known_version_source: https://index.crates.io/wa/sm/wasmtime-wasi-http
latest_known_version_checked: 2026-12-23
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: The Wasmtime WASI HTTP host can send guest HTTPS requests through Tokio Rustls.
aliases: []
registry: crates/wasmtime-wasi-http
id: wasmtime-wasi-http
name: Wasmtime WASI HTTP host
kind: package
ecosystem: crates
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The Wasmtime WASI HTTP host can send guest HTTPS requests through Tokio Rustls.
  sources:
    - url: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v52.0.1/crates/wasi-http/src/default_send_request.rs
      title: Wasmtime v52.0.1 default WASI HTTP sender
      published: null
      accessed: 2026-12-27
      quote: let connector = tokio_rustls::TlsConnector::from(tls_config);
    - url: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v52.0.1/Cargo.toml
      title: Wasmtime 52.0.1 workspace TLS features
      published: null
      accessed: 2026-12-27
      quote: "tokio-rustls = { version = \"0.26.4\", default-features = false, features = [\"ring\", \"tls12\", \"logging\"] }"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The Wasmtime WASI HTTP host can send guest HTTPS requests through Tokio Rustls.
  sources:
    - url: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v52.0.1/crates/wasi-http/src/default_send_request.rs
      title: Wasmtime v52.0.1 default WASI HTTP sender
      published: null
      accessed: 2026-12-27
      quote: let connector = tokio_rustls::TlsConnector::from(tls_config);
summary: The Wasmtime WASI HTTP host can send guest HTTPS requests through Tokio Rustls.
last_verified: 2026-12-27
confidence: primary
upstream_url: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v52.0.1/crates/wasi-http/src/default_send_request.rs
dependencies:
  - target: crates/async-trait
    constraint: ^0.1.89
    usage: runtime
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: runtime
  - target: crates/base64
    constraint: ^0.22.1
    usage: possible
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: build
  - target: crates/bytes
    constraint: ^1.11.1
    usage: runtime
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: runtime
  - target: crates/criterion
    constraint: ^0.8.2
    usage: possible
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: build
  - target: crates/env_logger
    constraint: ^0.11.5
    usage: possible
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: build
  - target: crates/flate2
    constraint: ^1.1.4
    usage: possible
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: build
  - target: crates/futures
    constraint: ^0.3.31
    usage: runtime
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: runtime
  - target: crates/futures
    constraint: ^0.3.31
    usage: possible
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: build
  - target: crates/http
    constraint: ^1.5.0
    usage: runtime
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: runtime
  - target: crates/http-body
    constraint: ^1.0.1
    usage: runtime
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: runtime
  - target: crates/http-body-util
    constraint: ^0.1.3
    usage: runtime
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: runtime
  - target: crates/hyper
    constraint: ^1.12.0
    usage: runtime
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: runtime
  - target: crates/pin-project-lite
    constraint: ^0.2.14
    usage: runtime
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: runtime
  - target: crates/rustix
    constraint: ^1.1.6
    usage: runtime
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: runtime
  - target: crates/rustls
    constraint: ^0.23.45
    usage: possible
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: runtime
  - target: crates/sha2
    constraint: ^0.10.2
    usage: possible
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: build
  - target: crates/tempfile
    constraint: ^3.27.0
    usage: possible
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: build
  - target: crates/test-log
    constraint: ^0.2.18
    usage: possible
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: build
  - target: crates/tokio
    constraint: ^1.51.6
    usage: runtime
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^1.51.6
    usage: possible
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: build
  - target: crates/tokio-rustls
    constraint: ^0.26.4
    usage: possible
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: runtime
  - target: crates/tokio-util
    constraint: ^0.7.16
    usage: possible
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: runtime
  - target: crates/tracing
    constraint: ^0.1.41
    usage: runtime
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: runtime
  - target: crates/tracing-subscriber
    constraint: ^0.3.20
    usage: possible
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: build
  - target: crates/wasm-compose
    constraint: ^0.264.0
    usage: possible
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: build
  - target: crates/wasmtime
    constraint: ^52.0.1
    usage: runtime
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: runtime
  - target: crates/wasmtime
    constraint: ^52.0.1
    usage: possible
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: build
  - target: crates/wasmtime-wasi
    constraint: ^52.0.1
    usage: runtime
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: runtime
  - target: crates/webpki-roots
    constraint: ^1.0.11
    usage: possible
    source: https://index.crates.io/wa/sm/wasmtime-wasi-http
    basis: declared
    phase: runtime
  - target: tool/tokio-rustls-ring
    constraint: 0.26.4 with ring for the v52.0.1 default HTTPS sender
    usage: possible
    phase: runtime
    source: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v52.0.1/Cargo.toml
    basis: declared
headline_scope: wasi-default-https
scopes:
  - id: wasi-default-https
    label: Wasmtime guest HTTPS requests
    operation: tls
    plane: data
    applies_when: A WASI guest sends an HTTPS request through the built-in default sender in wasmtime-wasi-http 51.0.1 or 52.0.1 with default-send-request enabled.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - transport-1
      - transport-2
      - transport-3
      - transport-4
      - transport-5
      - transport-6
      - transport-7
      - transport-8
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: tls-exchange
        group: transport
        role: client
        capability: key_exchange
        feature: Wasmtime guest HTTPS requests
        target: crates/tokio-rustls
        version_constraint: Tokio Rustls ^0.26.4 with the workspace selecting ring, tls12 and logging and disabling default features
        applies_when: A WASI guest sends an HTTPS request through the built-in default sender in wasmtime-wasi-http 51.0.1 or 52.0.1 with default-send-request enabled.
        source_refs:
          - transport-1
          - transport-2
          - transport-3
          - transport-4
          - transport-5
          - transport-6
          - transport-7
          - transport-8
        selection: selected
        evaluation:
          status: unresolved
          note: Workspace features alone do not identify the final Rustls provider, server credentials or negotiated parameters.
      - id: tls-signatures
        group: transport
        role: client
        capability: signatures
        feature: Wasmtime guest HTTPS requests
        target: crates/tokio-rustls
        version_constraint: Tokio Rustls ^0.26.4 with the workspace selecting ring, tls12 and logging and disabling default features
        applies_when: A WASI guest sends an HTTPS request through the built-in default sender in wasmtime-wasi-http 51.0.1 or 52.0.1 with default-send-request enabled.
        source_refs:
          - transport-1
          - transport-2
          - transport-3
          - transport-4
          - transport-5
          - transport-6
          - transport-7
          - transport-8
        selection: selected
        evaluation:
          status: unresolved
          note: Workspace features alone do not identify the final Rustls provider, server credentials or negotiated parameters.
scope_sources:
  - id: transport-1
    title: Wasmtime 52.0.1 HTTP sender feature
    url: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v52.0.1/crates/wasi-http/Cargo.toml
    published: null
    accessed: 2026-12-29
    quote: default-send-request = ["dep:tokio-rustls", "dep:rustls", "dep:webpki-roots"]
  - id: transport-2
    title: Wasmtime 52.0.1 HTTPS selection
    url: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v52.0.1/crates/wasi-http/src/default_send_request.rs
    published: null
    accessed: 2026-12-29
    quote: let use_tls = uri.scheme() == Some(&Scheme::HTTPS);
  - id: transport-3
    title: Wasmtime 52.0.1 TLS client connection
    url: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v52.0.1/crates/wasi-http/src/default_send_request.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      let stream = if use_tls {
                  let connector = tokio_rustls::TlsConnector::from(tls_config);
                  let domain = tls_server_name(&authority)?;
                  let stream = connector
                      .connect(domain, stream)
  - id: transport-4
    title: Wasmtime 52.0.1 workspace client features
    url: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v52.0.1/Cargo.toml
    published: null
    accessed: 2026-12-29
    quote: |-
      tokio-rustls = { version = "0.26.4", default-features = false, features = ["ring", "tls12", "logging"] }
      rustls = { version = "0.23.45", default-features = false, features = ["ring", "tls12", "logging"] }
  - id: transport-5
    title: Wasmtime 51.0.1 HTTP sender feature
    url: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v51.0.1/crates/wasi-http/Cargo.toml
    published: null
    accessed: 2026-12-29
    quote: default-send-request = ["dep:tokio-rustls", "dep:rustls", "dep:webpki-roots"]
  - id: transport-6
    title: Wasmtime 51.0.1 HTTPS selection
    url: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v51.0.1/crates/wasi-http/src/default_send_request.rs
    published: null
    accessed: 2026-12-29
    quote: let use_tls = uri.scheme() == Some(&Scheme::HTTPS);
  - id: transport-7
    title: Wasmtime 51.0.1 TLS client connection
    url: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v51.0.1/crates/wasi-http/src/default_send_request.rs
    published: null
    accessed: 2026-12-29
    quote: |-
      let connector = tokio_rustls::TlsConnector::from(std::sync::Arc::new(config));
                  let domain = tls_server_name(&authority)?;
                  let stream = connector
                      .connect(domain, stream)
                      .await
  - id: transport-8
    title: Wasmtime 51.0.1 workspace client features
    url: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v51.0.1/Cargo.toml
    published: null
    accessed: 2026-12-29
    quote: |-
      tokio-rustls = { version = "0.26.4", default-features = false, features = ["ring", "tls12", "logging"] }
      rustls = { version = "0.23.45", default-features = false, features = ["ring", "tls12", "logging"] }
---

The Wasmtime WASI HTTP host can send guest HTTPS requests through Tokio Rustls.
