---
schema_version: 3
description: Abstraction allowing borrowed data to be carried along with the backing data it borrows from.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.8.4
latest_known_version_source: https://index.crates.io/yo/ke/yoke
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Lifetime abstraction for borrowed data with its backing owner; pure data structure.
aliases: []
registry: crates/yoke
id: yoke
name: yoke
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
summary: Lifetime abstraction for borrowed data with its backing owner; pure data structure.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/unicode-org/icu4x
dependencies:
  - target: crates/bincode
    constraint: ^1.3.1
    usage: possible
    source: https://index.crates.io/yo/ke/yoke
    basis: declared
    phase: build
  - target: crates/postcard
    constraint: ^1.0.3
    usage: possible
    source: https://index.crates.io/yo/ke/yoke
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0.220
    usage: possible
    source: https://index.crates.io/yo/ke/yoke
    basis: declared
    phase: build
  - target: crates/stable_deref_trait
    constraint: ^1.2.0
    usage: runtime
    source: https://index.crates.io/yo/ke/yoke
    basis: declared
    phase: runtime
  - target: crates/yoke-derive
    constraint: ^0.8.4
    usage: possible
    source: https://index.crates.io/yo/ke/yoke
    basis: declared
    phase: runtime
  - target: crates/zerofrom
    constraint: ^0.1.6
    usage: possible
    source: https://index.crates.io/yo/ke/yoke
    basis: declared
    phase: runtime
---

Lifetime abstraction for borrowed data with its backing owner; pure data structure.
