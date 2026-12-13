---
schema_version: 3
description: A double-to-string conversion algorithm based on Schubfach and xjb.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 1.0.23
latest_known_version_source: https://index.crates.io/zm/ij/zmij
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Double-to-string conversion algorithm; pure computation.
aliases: []
registry: crates/zmij
id: zmij
name: zmij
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
summary: Double-to-string conversion algorithm; pure computation.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/dtolnay/zmij
dependencies:
  - target: crates/criterion
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/zm/ij/zmij
    basis: declared
    phase: build
  - target: crates/no-panic
    constraint: ^0.1.36
    usage: possible
    source: https://index.crates.io/zm/ij/zmij
    basis: declared
    phase: runtime
  - target: crates/num-bigint
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/zm/ij/zmij
    basis: declared
    phase: build
  - target: crates/num-integer
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/zm/ij/zmij
    basis: declared
    phase: build
  - target: crates/num_cpus
    constraint: ^1.8
    usage: possible
    source: https://index.crates.io/zm/ij/zmij
    basis: declared
    phase: build
  - target: crates/opt-level
    constraint: ^1
    usage: possible
    source: https://index.crates.io/zm/ij/zmij
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/zm/ij/zmij
    basis: declared
    phase: build
  - target: crates/ryu
    constraint: ^1
    usage: possible
    source: https://index.crates.io/zm/ij/zmij
    basis: declared
    phase: build
---

Double-to-string conversion algorithm; pure computation.
