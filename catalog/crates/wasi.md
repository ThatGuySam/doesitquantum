---
schema_version: 3
description: WASI API bindings for Rust.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.14.7+wasi-0.2.4
latest_known_version_source: https://index.crates.io/wa/si/wasi
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The crate exposes WASI host interfaces for HTTP and sockets.
aliases: []
registry: crates/wasi
id: wasi
name: wasi
kind: package
ecosystem: crates
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The crate exposes WASI host interfaces for HTTP and sockets.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/bytecodealliance/wasi-rs
dependencies:
  - target: crates/wasip2
    constraint: ^1.0.1
    usage: runtime
    source: https://index.crates.io/wa/si/wasi
    basis: declared
---

The crate exposes WASI host interfaces for HTTP and sockets.
