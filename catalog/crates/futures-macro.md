---
schema_version: 3
description: The futures-rs procedural macro implementations.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.3.34
latest_known_version_source: https://index.crates.io/fu/tu/futures-macro
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented scope is local or type-only and supplies no indication of network requests.
aliases: []
registry: crates/futures-macro
id: futures-macro
name: futures-macro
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
upstream_url: https://github.com/rust-lang/futures-rs
dependencies:
  - target: crates/proc-macro2
    constraint: ^1.0.60
    usage: runtime
    source: https://index.crates.io/fu/tu/futures-macro
    basis: declared
    phase: runtime
  - target: crates/quote
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/fu/tu/futures-macro
    basis: declared
    phase: runtime
  - target: crates/syn
    constraint: ^3.0
    usage: runtime
    source: https://index.crates.io/fu/tu/futures-macro
    basis: declared
    phase: runtime
    relationship: context
    scope: The manifest lists Syn as a normal dependency. Cargo omits Syn’s own test dependencies when building it here.
---

The documented scope is local or type-only and supplies no indication of network requests.
