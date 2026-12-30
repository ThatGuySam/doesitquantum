---
schema_version: 3
description: An event-driven, non-blocking I/O platform for writing asynchronous I/O backed applications.
description_source: https://crates.io/api/v1/crates/tokio
latest_known_version: 1.55.1
latest_known_version_source: https://index.crates.io/to/ki/tokio
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: crates/tokio
dependencies:
  - target: crates/async-stream
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
  - target: crates/backtrace
    constraint: ^0.3.58
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: both
  - target: crates/bytes
    constraint: ^1.2.1
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: runtime
  - target: crates/futures
    constraint: ^0.3.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
  - target: crates/futures-concurrency
    constraint: ^7.6.3
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
  - target: crates/futures-test
    constraint: ^0.3.31
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
  - target: crates/io-uring
    constraint: ^0.7.11
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2.168
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
  - target: crates/libc
    constraint: ^0.2.168
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: runtime
  - target: crates/loom
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
  - target: crates/mio
    constraint: ^1.2.5
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: runtime
  - target: crates/mio-aio
    constraint: ^2
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
  - target: crates/mockall
    constraint: ^0.13.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
  - target: crates/nix
    constraint: ^0.32.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
  - target: crates/parking_lot
    constraint: ^0.13.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: runtime
  - target: crates/pin-project-lite
    constraint: ^0.2.11
    usage: runtime
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: runtime
  - target: crates/proptest
    constraint: ^1
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.10.3
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
  - target: crates/signal-hook-registry
    constraint: ^1.1.1
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: runtime
  - target: crates/slab
    constraint: ^0.4.9
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: runtime
  - target: crates/socket2
    constraint: ^0.6.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
  - target: crates/socket2
    constraint: ^0.6.3
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: runtime
  - target: crates/tempfile
    constraint: ^3.1.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
  - target: crates/tokio-macros
    constraint: ~2.7.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: runtime
  - target: crates/tokio-rustls
    basis: inferred
    phase: runtime
    usage: possible
    constraint: Tokio applications explicitly wrapping a Tokio stream with tokio-rustls 0.26.6
    source: https://docs.rs/tokio-rustls/0.26.6/tokio_rustls/
  - target: crates/tokio-stream
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
  - target: crates/tokio-test
    constraint: ^0.4.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
  - target: crates/tracing
    constraint: ^0.1.29
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: runtime
  - target: crates/tracing-mock
    constraint: =0.1.0-beta.1
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
  - target: crates/wasm-bindgen-test
    constraint: ^0.3.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
  - target: crates/windows-link
    constraint: ^0.101
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: runtime
  - target: crates/windows-sys
    constraint: ^0.101
    usage: possible
    source: https://index.crates.io/to/ki/tokio
    basis: declared
    phase: build
id: "tokio"
name: "tokio"
kind: "package"
ecosystem: "crates"
vendor: "tokio-rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://raw.githubusercontent.com/tokio-rs/tokio/tokio-1.55.0/tokio/src/net/mod.rs"
      title: "Tokio 1.55.0 network bindings"
      published: null
      accessed: "2026-12-24"
      quote: "TCP/UDP/Unix bindings for `tokio`."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://raw.githubusercontent.com/tokio-rs/tokio/tokio-1.55.0/tokio/src/net/mod.rs"
      title: "Tokio 1.55.0 network bindings"
      published: null
      accessed: "2026-12-24"
      quote: "TCP/UDP/Unix bindings for `tokio`."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-24"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
