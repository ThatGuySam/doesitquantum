---
schema_version: 3
description: Custom derive for the zerovec crate.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.11.7
latest_known_version_source: https://index.crates.io/ze/ro/zerovec-derive
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented scope is local or type-only and supplies no indication of network requests.
aliases: []
registry: crates/zerovec-derive
id: zerovec-derive
name: zerovec-derive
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
summary: The documented scope is local or type-only and supplies no indication of network requests.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/unicode-org/icu4x
dependencies:
  - target: crates/bincode
    constraint: ^1.3.1
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec-derive
    basis: declared
    phase: build
  - target: crates/proc-macro2
    constraint: ^1.0.61
    usage: runtime
    source: https://index.crates.io/ze/ro/zerovec-derive
    basis: declared
    phase: runtime
  - target: crates/quote
    constraint: ^1.0.44
    usage: runtime
    source: https://index.crates.io/ze/ro/zerovec-derive
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0.220
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec-derive
    basis: declared
    phase: build
  - target: crates/serde_json
    constraint: ^1.0.45
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec-derive
    basis: declared
    phase: build
  - target: crates/syn
    constraint: ^3.0
    usage: runtime
    source: https://index.crates.io/ze/ro/zerovec-derive
    basis: declared
    phase: runtime
    relationship: context
    scope: The manifest lists Syn as a normal dependency. Cargo omits Syn’s own test dependencies when building it here.
---

The documented scope is local or type-only and supplies no indication of network requests.
