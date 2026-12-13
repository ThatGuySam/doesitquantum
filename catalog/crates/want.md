---
schema_version: 3
description: Detect when another Future wants a result.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.3.2
latest_known_version_source: https://index.crates.io/wa/nt/want
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Signals between futures whether a value is wanted; in-process synchronization only.
aliases: []
registry: crates/want
id: want
name: want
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
summary: Signals between futures whether a value is wanted; in-process synchronization only.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/seanmonstar/want
dependencies:
  - target: crates/tokio-executor
    constraint: ^0.2.0-alpha.2
    usage: possible
    source: https://index.crates.io/wa/nt/want
    basis: declared
    phase: build
  - target: crates/tokio-sync
    constraint: ^0.2.0-alpha.2
    usage: possible
    source: https://index.crates.io/wa/nt/want
    basis: declared
    phase: build
  - target: crates/try-lock
    constraint: ^0.2.4
    usage: runtime
    source: https://index.crates.io/wa/nt/want
    basis: declared
    phase: runtime
---

Signals between futures whether a value is wanted; in-process synchronization only.
