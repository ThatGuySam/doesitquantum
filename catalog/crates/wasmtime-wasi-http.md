---
schema_version: 3
description: The Wasmtime WASI HTTP host can send guest HTTPS requests through Tokio Rustls.
description_source: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v51.0.1/crates/wasi-http/src/default_send_request.rs
latest_known_version: 51.0.1
latest_known_version_source: https://index.crates.io/wa/sm/wasmtime-wasi-http
latest_known_version_checked: 2026-12-10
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
    - url: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v51.0.1/crates/wasi-http/src/default_send_request.rs
      title: Wasmtime v51.0.1 default WASI HTTP sender
      published: null
      accessed: 2026-12-10
      quote: let connector = tokio_rustls::TlsConnector::from(std::sync::Arc::new(config));
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The Wasmtime WASI HTTP host can send guest HTTPS requests through Tokio Rustls.
  sources:
    - url: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v51.0.1/crates/wasi-http/src/default_send_request.rs
      title: Wasmtime v51.0.1 default WASI HTTP sender
      published: null
      accessed: 2026-12-10
      quote: let connector = tokio_rustls::TlsConnector::from(std::sync::Arc::new(config));
summary: The Wasmtime WASI HTTP host can send guest HTTPS requests through Tokio Rustls.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v51.0.1/crates/wasi-http/src/default_send_request.rs
dependencies:
  - target: tool/tokio-rustls-ring
    constraint: 0.26.4 with ring for the v51.0.1 default HTTPS sender
    usage: possible
    phase: runtime
    source: https://raw.githubusercontent.com/bytecodealliance/wasmtime/v51.0.1/Cargo.toml
    basis: declared
---

The Wasmtime WASI HTTP host can send guest HTTPS requests through Tokio Rustls.
