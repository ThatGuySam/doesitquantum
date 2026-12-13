---
schema_version: 3
description: A key-value Map implementation based on a flat, sorted Vec.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.8.3
latest_known_version_source: https://index.crates.io/li/te/litemap
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Sorted-Vec map data structure; pure data structure.
aliases: []
registry: crates/litemap
id: litemap
name: litemap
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
summary: Sorted-Vec map data structure; pure data structure.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/unicode-org/icu4x
dependencies:
  - target: crates/bincode
    constraint: ^1.3.1
    usage: possible
    source: https://index.crates.io/li/te/litemap
    basis: declared
    phase: build
  - target: crates/criterion
    constraint: ^0.5.0
    usage: possible
    source: https://index.crates.io/li/te/litemap
    basis: declared
    phase: build
  - target: crates/databake
    constraint: ^0.2.0
    usage: possible
    source: https://index.crates.io/li/te/litemap
    basis: declared
    phase: runtime
  - target: crates/postcard
    constraint: ^1.0.3
    usage: possible
    source: https://index.crates.io/li/te/litemap
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/li/te/litemap
    basis: declared
    phase: build
  - target: crates/rkyv
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/li/te/litemap
    basis: declared
    phase: build
  - target: crates/serde_core
    constraint: ^1.0.220
    usage: possible
    source: https://index.crates.io/li/te/litemap
    basis: declared
    phase: both
  - target: crates/serde_json
    constraint: ^1.0.45
    usage: possible
    source: https://index.crates.io/li/te/litemap
    basis: declared
    phase: build
  - target: crates/yoke
    constraint: ^0.8.3
    usage: possible
    source: https://index.crates.io/li/te/litemap
    basis: declared
    phase: runtime
---

Sorted-Vec map data structure; pure data structure.
