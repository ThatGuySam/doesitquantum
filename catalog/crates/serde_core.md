---
schema_version: 3
description: Serde traits only, with no support for derive -- use the `serde` crate instead.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 1.0.230
latest_known_version_source: https://index.crates.io/se/rd/serde_core
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Serde serialization traits only; pure computation.
aliases: []
registry: crates/serde_core
id: serde_core
name: serde_core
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
summary: Serde serialization traits only; pure computation.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/serde-rs/serde
dependencies:
  - target: crates/serde
    constraint: ^1
    usage: possible
    source: https://index.crates.io/se/rd/serde_core
    basis: declared
    phase: build
  - target: crates/serde_derive
    constraint: =1.0.230
    usage: possible
    source: https://index.crates.io/se/rd/serde_core
    basis: declared
    phase: runtime
  - target: crates/serde_derive
    constraint: ^1
    usage: possible
    source: https://index.crates.io/se/rd/serde_core
    basis: declared
    phase: build
---

Serde serialization traits only; pure computation.
