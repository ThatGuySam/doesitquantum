---
schema_version: 3
description: Zero-copy vector backed by a byte array.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.11.9
latest_known_version_source: https://index.crates.io/ze/ro/zerovec
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Zero-copy vector backed by bytes; pure data structure.
aliases: []
registry: crates/zerovec
id: zerovec
name: zerovec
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
summary: Zero-copy vector backed by bytes; pure data structure.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/unicode-org/icu4x
dependencies:
  - target: crates/bincode
    constraint: ^1.3.1
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: build
  - target: crates/criterion
    constraint: ^0.5.0
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: build
  - target: crates/databake
    constraint: ^0.2.0
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: runtime
  - target: crates/getrandom
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: build
  - target: crates/iai
    constraint: ^0.1.1
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: build
  - target: crates/insta
    constraint: ^1.43.2
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: build
  - target: crates/postcard
    constraint: ^1.0.3
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: build
  - target: crates/rand_distr
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: build
  - target: crates/rand_pcg
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: build
  - target: crates/rmp-serde
    constraint: ^1.2.0
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: build
  - target: crates/schemars
    constraint: ^1.0.4
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0.220
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: both
  - target: crates/serde_json
    constraint: ^1.0.45
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: build
  - target: crates/twox-hash
    constraint: ^2.0.0
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: runtime
  - target: crates/yoke
    constraint: ^0.8.4
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: both
  - target: crates/zerofrom
    constraint: ^0.1.6
    usage: runtime
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: runtime
  - target: crates/zerovec-derive
    constraint: ^0.11.7
    usage: possible
    source: https://index.crates.io/ze/ro/zerovec
    basis: declared
    phase: runtime
---

Zero-copy vector backed by bytes; pure data structure.
