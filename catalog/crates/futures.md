---
schema_version: 3
description: An implementation of futures and streams featuring zero allocations, composability, and iterator-like interfaces.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.3.34
latest_known_version_source: https://index.crates.io/fu/tu/futures
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Future and stream abstractions and combinators; it performs no I/O by itself.
aliases: []
registry: crates/futures
id: futures
name: futures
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
summary: Future and stream abstractions and combinators; it performs no I/O by itself.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/rust-lang/futures-rs
dependencies:
  - target: crates/assert_matches
    constraint: ^1.3.0
    usage: possible
    source: https://index.crates.io/fu/tu/futures
    basis: declared
    phase: build
  - target: crates/futures-channel
    constraint: ^0.3.34
    usage: runtime
    source: https://index.crates.io/fu/tu/futures
    basis: declared
    phase: runtime
  - target: crates/futures-core
    constraint: ^0.3.34
    usage: runtime
    source: https://index.crates.io/fu/tu/futures
    basis: declared
    phase: runtime
  - target: crates/futures-executor
    constraint: ^0.3.34
    usage: possible
    source: https://index.crates.io/fu/tu/futures
    basis: declared
    phase: runtime
  - target: crates/futures-io
    constraint: ^0.3.34
    usage: runtime
    source: https://index.crates.io/fu/tu/futures
    basis: declared
    phase: runtime
  - target: crates/futures-sink
    constraint: ^0.3.34
    usage: runtime
    source: https://index.crates.io/fu/tu/futures
    basis: declared
    phase: runtime
  - target: crates/futures-task
    constraint: ^0.3.34
    usage: runtime
    source: https://index.crates.io/fu/tu/futures
    basis: declared
    phase: runtime
  - target: crates/futures-util
    constraint: ^0.3.34
    usage: runtime
    source: https://index.crates.io/fu/tu/futures
    basis: declared
    phase: runtime
  - target: crates/pin-project
    constraint: ^1.0.11
    usage: possible
    source: https://index.crates.io/fu/tu/futures
    basis: declared
    phase: build
  - target: crates/static_assertions
    constraint: ^1
    usage: possible
    source: https://index.crates.io/fu/tu/futures
    basis: declared
    phase: build
  - target: crates/tokio
    constraint: ^0.1.11
    usage: possible
    source: https://index.crates.io/fu/tu/futures
    basis: declared
    phase: build
    relationship: context
    scope: The compatibility test runs a delayed future on the Tokio 0.1 executor.
---

Future and stream abstractions and combinators; it performs no I/O by itself.
