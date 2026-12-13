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
    phase: runtime
scope_sources:
  - id: trace-provider-1
    url: https://docs.rs/wasi/0.14.7+wasi-0.2.4/wasi/http/outgoing_handler/fn.handle.html
    title: WASI Preview 2 outgoing HTTP interface
    published: null
    accessed: 2026-12-10
    quote: This function is invoked with an outgoing HTTP Request
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The crate exposes WASI host interfaces for HTTP and sockets.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Wasmtime host HTTP transport
    operation: tls
    plane: data
    applies_when: When a WASI Preview 2 guest runs with the Wasmtime HTTP host, the host uses its default HTTPS sender, and Rustls selects ring for the process.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: crates/wasmtime-wasi-http
        version_constraint: Wasmtime v51.0.1 default-send-request feature
        applies_when: When a WASI Preview 2 guest runs with the Wasmtime HTTP host, the host uses its default HTTPS sender, and Rustls selects ring for the process.
        feature: Wasmtime host HTTP transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: crates/wasmtime-wasi-http
        version_constraint: Wasmtime v51.0.1 default-send-request feature
        applies_when: When a WASI Preview 2 guest runs with the Wasmtime HTTP host, the host uses its default HTTPS sender, and Rustls selects ring for the process.
        feature: Wasmtime host HTTP transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The crate exposes WASI host interfaces for HTTP and sockets.
