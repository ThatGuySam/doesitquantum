---
schema_version: 3
description: Serde-compatible spanned Value.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 1.1.3
latest_known_version_source: https://index.crates.io/se/rd/serde_spanned
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Serde-compatible spanned value wrapper; pure data structure.
aliases: []
registry: crates/serde_spanned
id: serde_spanned
name: serde_spanned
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
summary: Serde-compatible spanned value wrapper; pure data structure.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/toml-rs/toml
dependencies:
  - target: crates/serde
    constraint: ^1
    usage: possible
    source: https://index.crates.io/se/rd/serde_spanned
    basis: declared
    phase: build
  - target: crates/serde-untagged
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/se/rd/serde_spanned
    basis: declared
    phase: build
  - target: crates/serde_core
    constraint: ^1.0.228
    usage: possible
    source: https://index.crates.io/se/rd/serde_spanned
    basis: declared
    phase: runtime
  - target: crates/serde_derive
    constraint: ^1
    usage: possible
    source: https://index.crates.io/se/rd/serde_spanned
    basis: declared
    phase: build
---

Serde-compatible spanned value wrapper; pure data structure.
