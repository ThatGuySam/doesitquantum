---
schema_version: 3
description: Tower is a library of modular and reusable components for building robust clients and servers.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.5.3
latest_known_version_source: https://index.crates.io/to/we/tower
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate wraps caller-supplied services with middleware for timeouts, retries and load balancing.
aliases: []
registry: crates/tower
id: tower
name: tower
kind: package
ecosystem: crates
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The crate wraps caller-supplied services with middleware for timeouts, retries and load balancing.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/tower-rs/tower
dependencies:
  - target: crates/futures
    constraint: ^0.3.22
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: build
  - target: crates/futures-core
    constraint: ^0.3.22
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: runtime
  - target: crates/futures-util
    constraint: ^0.3.22
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: both
  - target: crates/hdrhistogram
    constraint: ^7.0
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: both
  - target: crates/http
    constraint: ^1
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: build
  - target: crates/indexmap
    constraint: ^2.0.2
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: runtime
  - target: crates/pin-project-lite
    constraint: ^0.2.7
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: runtime
  - target: crates/quickcheck
    constraint: ^1
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: build
  - target: crates/slab
    constraint: ^0.4.9
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: runtime
  - target: crates/sync_wrapper
    constraint: ^1
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^1.6.2
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: both
    relationship: context
    scope: Middleware uses timers, task scheduling, channels and I/O traits. MakeConnection delegates the transport to the supplied Service.
  - target: crates/tokio-stream
    constraint: ^0.1.1
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: build
  - target: crates/tokio-test
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: build
  - target: crates/tokio-util
    constraint: ^0.7.0
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: runtime
  - target: crates/tower-layer
    constraint: ^0.3.3
    usage: runtime
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: runtime
  - target: crates/tower-service
    constraint: ^0.3.3
    usage: runtime
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: runtime
  - target: crates/tower-test
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: build
  - target: crates/tracing
    constraint: ^0.1.2
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: both
  - target: crates/tracing-subscriber
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/to/we/tower
    basis: declared
    phase: build
---

The crate wraps caller-supplied services with middleware for timeouts, retries and load balancing.
