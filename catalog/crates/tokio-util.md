---
schema_version: 3
description: Additional utilities for working with Tokio.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.7.20
latest_known_version_source: https://index.crates.io/to/ki/tokio-util
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The crate provides framed network adapters that use Tokio for socket I/O.
aliases: []
registry: crates/tokio-util
id: tokio-util
name: tokio-util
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
summary: The crate provides framed network adapters that use Tokio for socket I/O.
last_verified: 2026-12-11
confidence: unverified
upstream_url: https://github.com/tokio-rs/tokio
dependencies:
  - target: crates/async-stream
    constraint: ^0.3.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: build
  - target: crates/bytes
    constraint: ^1.5.0
    usage: runtime
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: runtime
  - target: crates/futures
    constraint: ^0.3.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: build
  - target: crates/futures-core
    constraint: ^0.3.0
    usage: runtime
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: runtime
  - target: crates/futures-io
    constraint: ^0.3.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: runtime
  - target: crates/futures-sink
    constraint: ^0.3.0
    usage: runtime
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: runtime
  - target: crates/futures-test
    constraint: ^0.3.5
    usage: possible
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: build
  - target: crates/futures-util
    constraint: ^0.3.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: runtime
  - target: crates/hashbrown
    constraint: ^0.15.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2.168
    usage: possible
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: runtime
  - target: crates/loom
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: build
  - target: crates/parking_lot
    constraint: ^0.12.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: build
  - target: crates/pin-project-lite
    constraint: ^0.2.11
    usage: runtime
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: runtime
  - target: crates/slab
    constraint: ^0.4.4
    usage: possible
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: runtime
  - target: crates/tempfile
    constraint: ^3.1.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: build
  - target: crates/tokio
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: build
  - target: crates/tokio
    constraint: ^1.51.0
    usage: runtime
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: runtime
  - target: crates/tokio-stream
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: build
  - target: crates/tokio-test
    constraint: ^0.4.0
    usage: possible
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: build
  - target: crates/tracing
    constraint: ^0.1.29
    usage: possible
    source: https://index.crates.io/to/ki/tokio-util
    basis: declared
    phase: runtime
---

The crate provides framed network adapters that use Tokio for socket I/O.
