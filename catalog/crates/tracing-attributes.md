---
schema_version: 3
description: Procedural macro attributes for automatically instrumenting functions.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.1.32
latest_known_version_source: https://index.crates.io/tr/ac/tracing-attributes
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented scope is local or type-only and supplies no indication of network requests.
aliases: []
registry: crates/tracing-attributes
id: tracing-attributes
name: tracing-attributes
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
upstream_url: https://github.com/tokio-rs/tracing
dependencies:
  - target: crates/async-trait
    constraint: ^0.1.67
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-attributes
    basis: declared
    phase: build
  - target: crates/proc-macro2
    constraint: ^1.0.60
    usage: runtime
    source: https://index.crates.io/tr/ac/tracing-attributes
    basis: declared
    phase: runtime
  - target: crates/quote
    constraint: ^1.0.20
    usage: runtime
    source: https://index.crates.io/tr/ac/tracing-attributes
    basis: declared
    phase: runtime
  - target: crates/rustversion
    constraint: ^1.0.9
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-attributes
    basis: declared
    phase: build
  - target: crates/syn
    constraint: ^3.0.6
    usage: runtime
    source: https://index.crates.io/tr/ac/tracing-attributes
    basis: declared
    phase: runtime
    relationship: context
    scope: The manifest lists Syn as a normal dependency. Cargo omits Syn’s own test dependencies when building it here.
  - target: crates/tokio-test
    constraint: ^0.4.2
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-attributes
    basis: declared
    phase: build
  - target: crates/tracing
    constraint: ^0.1.42
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-attributes
    basis: declared
    phase: build
  - target: crates/tracing-subscriber
    constraint: ^0.3.0
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-attributes
    basis: declared
    phase: build
  - target: crates/trybuild
    constraint: ^1.0.64
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-attributes
    basis: declared
    phase: build
---

The documented scope is local or type-only and supplies no indication of network requests.
