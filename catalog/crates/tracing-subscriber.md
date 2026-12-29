---
schema_version: 3
description: Utilities for implementing and composing `tracing` subscribers.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.3.24
latest_known_version_source: https://index.crates.io/tr/ac/tracing-subscriber
latest_known_version_checked: 2026-12-15
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Formats and filters tracing events to local writers such as stdout or files; it opens no network connections itself.
aliases: []
registry: crates/tracing-subscriber
id: tracing-subscriber
name: tracing-subscriber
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
summary: Formats and filters tracing events to local writers such as stdout or files; it opens no network connections itself.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/tokio-rs/tracing
dependencies:
  - target: crates/chrono
    constraint: ^0.4.26
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: runtime
  - target: crates/criterion
    constraint: ^0.3.6
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: build
  - target: crates/log
    constraint: ^0.4.17
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: build
  - target: crates/matchers
    constraint: ^0.2.0
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: runtime
  - target: crates/nu-ansi-term
    constraint: ^0.50.0
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: runtime
  - target: crates/once_cell
    constraint: ^1.13.0
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: runtime
  - target: crates/parking_lot
    constraint: ^0.12.1
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: runtime
  - target: crates/regex
    constraint: ^1
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: build
  - target: crates/regex-automata
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0.140
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: runtime
  - target: crates/serde_json
    constraint: ^1.0.82
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: runtime
  - target: crates/sharded-slab
    constraint: ^0.1.4
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: runtime
  - target: crates/smallvec
    constraint: ^1.9.0
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: runtime
  - target: crates/thread_local
    constraint: ^1.1.4
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: runtime
  - target: crates/time
    constraint: ^0.3.2
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: both
  - target: crates/tokio
    constraint: ^1
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: build
    relationship: context
    scope: Tokio runs asynchronous subscriber tests. The tokio::net documentation example filters spans by target.
  - target: crates/tracing
    constraint: ^0.1.43
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: both
  - target: crates/tracing-core
    constraint: ^0.1.35
    usage: runtime
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: runtime
  - target: crates/tracing-futures
    constraint: ^0.2.0
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: build
  - target: crates/tracing-log
    constraint: ^0.2.0
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: both
  - target: crates/tracing-serde
    constraint: ^0.2.0
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: runtime
  - target: crates/valuable
    constraint: ^0.1.0
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: runtime
  - target: crates/valuable-serde
    constraint: ^0.1.0
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-subscriber
    basis: declared
    phase: runtime
---

Formats and filters tracing events to local writers such as stdout or files; it opens no network connections itself.
