---
schema_version: 3
description: Custom derive for traits from the zerocopy crate.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.8.66
latest_known_version_source: https://index.crates.io/ze/ro/zerocopy-derive
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented scope is local or type-only and supplies no indication of network requests.
aliases: []
registry: crates/zerocopy-derive
id: zerocopy-derive
name: zerocopy-derive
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
upstream_url: https://github.com/google/zerocopy
dependencies:
  - target: crates/dissimilar
    constraint: ^1.0.9
    usage: possible
    source: https://index.crates.io/ze/ro/zerocopy-derive
    basis: declared
    phase: build
  - target: crates/prettyplease
    constraint: ^0.2.17
    usage: possible
    source: https://index.crates.io/ze/ro/zerocopy-derive
    basis: declared
    phase: build
  - target: crates/proc-macro2
    constraint: ^1.0.1
    usage: runtime
    source: https://index.crates.io/ze/ro/zerocopy-derive
    basis: declared
    phase: runtime
  - target: crates/quote
    constraint: ^1.0.40
    usage: runtime
    source: https://index.crates.io/ze/ro/zerocopy-derive
    basis: declared
    phase: runtime
  - target: crates/rustversion
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/ze/ro/zerocopy-derive
    basis: declared
    phase: build
  - target: crates/static_assertions
    constraint: ^1.1
    usage: possible
    source: https://index.crates.io/ze/ro/zerocopy-derive
    basis: declared
    phase: build
  - target: crates/syn
    constraint: ^2.0.46
    usage: runtime
    source: https://index.crates.io/ze/ro/zerocopy-derive
    basis: declared
    phase: runtime
    relationship: context
    scope: The manifest lists Syn as a normal dependency. This range is limited to Syn 2.x.
  - target: crates/syn
    constraint: ^2.0.46
    usage: possible
    source: https://index.crates.io/ze/ro/zerocopy-derive
    basis: declared
    phase: build
    relationship: context
    scope: The manifest lists Syn as a development dependency. This range is limited to Syn 2.x.
---

The documented scope is local or type-only and supplies no indication of network requests.
