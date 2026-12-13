---
schema_version: 3
description: A fast, non-cryptographic, minimally DoS-resistant hashing algorithm.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.2.0
latest_known_version_source: https://index.crates.io/fo/ld/foldhash
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Fast non-cryptographic hash function; pure computation.
aliases: []
registry: crates/foldhash
id: foldhash
name: foldhash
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
summary: Fast non-cryptographic hash function; pure computation.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/orlp/foldhash
dependencies:
  - target: crates/ahash
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/fo/ld/foldhash
    basis: declared
    phase: build
  - target: crates/chrono
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/fo/ld/foldhash
    basis: declared
    phase: build
  - target: crates/criterion
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/fo/ld/foldhash
    basis: declared
    phase: build
  - target: crates/fxhash
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/fo/ld/foldhash
    basis: declared
    phase: build
  - target: crates/hashbrown
    constraint: ^0.15
    usage: possible
    source: https://index.crates.io/fo/ld/foldhash
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/fo/ld/foldhash
    basis: declared
    phase: build
  - target: crates/rapidhash
    constraint: ^3.1.0
    usage: possible
    source: https://index.crates.io/fo/ld/foldhash
    basis: declared
    phase: build
  - target: crates/uuid
    constraint: ^1.8
    usage: possible
    source: https://index.crates.io/fo/ld/foldhash
    basis: declared
    phase: build
---

Fast non-cryptographic hash function; pure computation.
