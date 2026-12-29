---
schema_version: 3
description: Type erasure for async trait methods.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.1.95
latest_known_version_source: https://index.crates.io/as/yn/async-trait
latest_known_version_checked: 2026-12-27
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented scope is local or type-only and supplies no indication of network requests.
aliases: []
registry: crates/async-trait
id: async-trait
name: async-trait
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
upstream_url: https://github.com/dtolnay/async-trait
dependencies:
  - target: crates/futures
    constraint: ^0.3.30
    usage: possible
    source: https://index.crates.io/as/yn/async-trait
    basis: declared
    phase: build
  - target: crates/proc-macro2
    constraint: ^1.0.74
    usage: runtime
    source: https://index.crates.io/as/yn/async-trait
    basis: declared
    phase: runtime
  - target: crates/quote
    constraint: ^1.0.35
    usage: runtime
    source: https://index.crates.io/as/yn/async-trait
    basis: declared
    phase: runtime
  - target: crates/rustversion
    constraint: ^1.0.13
    usage: possible
    source: https://index.crates.io/as/yn/async-trait
    basis: declared
    phase: build
  - target: crates/syn
    constraint: ^3
    usage: runtime
    source: https://index.crates.io/as/yn/async-trait
    basis: declared
    phase: runtime
    relationship: context
    scope: The manifest lists Syn as a normal dependency. Cargo omits Syn’s own test dependencies when building it here.
  - target: crates/tracing
    constraint: ^0.1.40
    usage: possible
    source: https://index.crates.io/as/yn/async-trait
    basis: declared
    phase: build
  - target: crates/tracing-attributes
    constraint: ^0.1.27
    usage: possible
    source: https://index.crates.io/as/yn/async-trait
    basis: declared
    phase: build
  - target: crates/trybuild
    constraint: ^1.0.125
    usage: possible
    source: https://index.crates.io/as/yn/async-trait
    basis: declared
    phase: build
---

The documented scope is local or type-only and supplies no indication of network requests.
