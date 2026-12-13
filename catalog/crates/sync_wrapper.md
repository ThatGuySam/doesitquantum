---
schema_version: 3
description: A tool for enlisting the compiler's help in proving the absence of concurrency.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 1.0.3
latest_known_version_source: https://index.crates.io/sy/nc/sync_wrapper
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Wrapper type proving exclusive access for Sync; type-level only.
aliases: []
registry: crates/sync_wrapper
id: sync_wrapper
name: sync_wrapper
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
summary: Wrapper type proving exclusive access for Sync; type-level only.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/Actyx/sync_wrapper
dependencies:
  - target: crates/futures
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/sy/nc/sync_wrapper
    basis: declared
    phase: build
  - target: crates/futures-core
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/sy/nc/sync_wrapper
    basis: declared
    phase: runtime
  - target: crates/pin-project-lite
    constraint: ^0.2.7
    usage: possible
    source: https://index.crates.io/sy/nc/sync_wrapper
    basis: declared
    phase: build
---

Wrapper type proving exclusive access for Sync; type-level only.
