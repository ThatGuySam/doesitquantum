---
schema_version: 3
description: A proc-macro library for reading attributes into structs when implementing custom derives.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.24.1
latest_known_version_source: https://index.crates.io/da/rl/darling
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented scope is local or type-only and supplies no indication of network requests.
aliases: []
registry: crates/darling
id: darling
name: darling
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
upstream_url: https://github.com/TedDriggs/darling
dependencies:
  - target: crates/darling_core
    constraint: =0.24.1
    usage: runtime
    source: https://index.crates.io/da/rl/darling
    basis: declared
    phase: runtime
  - target: crates/darling_macro
    constraint: =0.24.1
    usage: runtime
    source: https://index.crates.io/da/rl/darling
    basis: declared
    phase: runtime
  - target: crates/proc-macro2
    constraint: ^1.0.86
    usage: possible
    source: https://index.crates.io/da/rl/darling
    basis: declared
    phase: build
  - target: crates/quote
    constraint: ^1.0.18
    usage: possible
    source: https://index.crates.io/da/rl/darling
    basis: declared
    phase: build
  - target: crates/rustversion
    constraint: ^1.0.9
    usage: possible
    source: https://index.crates.io/da/rl/darling
    basis: declared
    phase: build
  - target: crates/syn
    constraint: ^3.0.0
    usage: possible
    source: https://index.crates.io/da/rl/darling
    basis: declared
    phase: build
    relationship: context
    scope: The manifest lists Syn as a development dependency. Cargo omits Syn’s own test dependencies when building it here.
  - target: crates/trybuild
    constraint: ^1.0.89
    usage: possible
    source: https://index.crates.io/da/rl/darling
    basis: declared
    phase: build
---

The documented scope is local or type-only and supplies no indication of network requests.
