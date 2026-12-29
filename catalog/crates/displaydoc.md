---
schema_version: 3
description: A derive macro for implementing the display Trait via a doc comment and string interpolation.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.2.7
latest_known_version_source: https://index.crates.io/di/sp/displaydoc
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented scope is local or type-only and supplies no indication of network requests.
aliases: []
registry: crates/displaydoc
id: displaydoc
name: displaydoc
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
upstream_url: https://github.com/yaahc/displaydoc
dependencies:
  - target: crates/libc
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/di/sp/displaydoc
    basis: declared
    phase: build
  - target: crates/pretty_assertions
    constraint: ^1.4.0
    usage: possible
    source: https://index.crates.io/di/sp/displaydoc
    basis: declared
    phase: build
  - target: crates/proc-macro2
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/di/sp/displaydoc
    basis: declared
    phase: runtime
  - target: crates/quote
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/di/sp/displaydoc
    basis: declared
    phase: runtime
  - target: crates/rustversion
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/di/sp/displaydoc
    basis: declared
    phase: build
  - target: crates/static_assertions
    constraint: ^1.1
    usage: possible
    source: https://index.crates.io/di/sp/displaydoc
    basis: declared
    phase: build
  - target: crates/syn
    constraint: ^3.0
    usage: runtime
    source: https://index.crates.io/di/sp/displaydoc
    basis: declared
    phase: runtime
    relationship: context
    scope: The manifest lists Syn as a normal dependency. Cargo omits Syn’s own test dependencies when building it here.
  - target: crates/thiserror
    constraint: ^1.0.24
    usage: possible
    source: https://index.crates.io/di/sp/displaydoc
    basis: declared
    phase: build
  - target: crates/trybuild
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/di/sp/displaydoc
    basis: declared
    phase: build
---

The documented scope is local or type-only and supplies no indication of network requests.
