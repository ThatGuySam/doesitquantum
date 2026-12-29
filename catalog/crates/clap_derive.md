---
schema_version: 3
description: Parse command line argument by defining a struct, derive crate.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 4.6.9
latest_known_version_source: https://index.crates.io/cl/ap/clap_derive
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented scope is local or type-only and supplies no indication of network requests.
aliases: []
registry: crates/clap_derive
id: clap_derive
name: clap_derive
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
upstream_url: https://github.com/clap-rs/clap
dependencies:
  - target: crates/anstyle
    constraint: ^1.0.14
    usage: possible
    source: https://index.crates.io/cl/ap/clap_derive
    basis: declared
    phase: runtime
  - target: crates/heck
    constraint: ^0.5.0
    usage: runtime
    source: https://index.crates.io/cl/ap/clap_derive
    basis: declared
    phase: runtime
  - target: crates/proc-macro2
    constraint: ^1.0.107
    usage: runtime
    source: https://index.crates.io/cl/ap/clap_derive
    basis: declared
    phase: runtime
  - target: crates/pulldown-cmark
    constraint: ^0.13.6
    usage: possible
    source: https://index.crates.io/cl/ap/clap_derive
    basis: declared
    phase: runtime
  - target: crates/quote
    constraint: ^1.0.47
    usage: runtime
    source: https://index.crates.io/cl/ap/clap_derive
    basis: declared
    phase: runtime
  - target: crates/syn
    constraint: ^3.0.10
    usage: runtime
    source: https://index.crates.io/cl/ap/clap_derive
    basis: declared
    phase: runtime
    relationship: context
    scope: The manifest lists Syn as a normal dependency. Cargo omits Syn’s own test dependencies when building it here.
---

The documented scope is local or type-only and supplies no indication of network requests.
