---
schema_version: 3
description: Executors for asynchronous tasks based on the futures-rs library.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.3.34
latest_known_version_source: https://index.crates.io/fu/tu/futures-executor
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Executors for running futures in-process; no I/O of its own.
aliases: []
registry: crates/futures-executor
id: futures-executor
name: futures-executor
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
summary: Executors for running futures in-process; no I/O of its own.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/rust-lang/futures-rs
dependencies:
  - target: crates/futures-core
    constraint: ^0.3.34
    usage: runtime
    source: https://index.crates.io/fu/tu/futures-executor
    basis: declared
    phase: runtime
  - target: crates/futures-task
    constraint: ^0.3.34
    usage: runtime
    source: https://index.crates.io/fu/tu/futures-executor
    basis: declared
    phase: runtime
  - target: crates/futures-util
    constraint: ^0.3.34
    usage: runtime
    source: https://index.crates.io/fu/tu/futures-executor
    basis: declared
    phase: runtime
---

Executors for running futures in-process; no I/O of its own.
