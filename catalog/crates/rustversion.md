---
schema_version: 3
description: Conditional compilation according to rustc compiler version.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 1.0.23
latest_known_version_source: https://index.crates.io/ru/st/rustversion
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Compile-time macro for conditional compilation by rustc version; build-time only.
aliases: []
registry: crates/rustversion
id: rustversion
name: rustversion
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
summary: Compile-time macro for conditional compilation by rustc version; build-time only.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/dtolnay/rustversion
dependencies:
  - target: crates/trybuild
    constraint: ^1.0.49
    usage: possible
    source: https://index.crates.io/ru/st/rustversion
    basis: declared
    phase: build
---

Compile-time macro for conditional compilation by rustc version; build-time only.
