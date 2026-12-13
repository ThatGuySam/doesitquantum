---
schema_version: 3
description: Spin-based synchronization primitives.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.12.3
latest_known_version_source: https://index.crates.io/sp/in/spin
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Spin-lock synchronization primitives; in-process only.
aliases: []
registry: crates/spin
id: spin
name: spin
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
summary: Spin-lock synchronization primitives; in-process only.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://codeberg.org/zesterer/spin
dependencies:
  - target: crates/criterion
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/sp/in/spin
    basis: declared
    phase: build
  - target: crates/lock_api
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/sp/in/spin
    basis: declared
    phase: runtime
  - target: crates/portable-atomic
    constraint: ^1.3
    usage: possible
    source: https://index.crates.io/sp/in/spin
    basis: declared
    phase: runtime
  - target: crates/rustc-std-workspace-core
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/sp/in/spin
    basis: declared
    phase: runtime
---

Spin-lock synchronization primitives; in-process only.
