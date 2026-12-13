---
schema_version: 3
description: A non-cryptographic hash function using AES-NI for high performance.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.8.17
latest_known_version_source: https://index.crates.io/ah/as/ahash
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Non-cryptographic hash function for hash maps; pure computation.
aliases: []
registry: crates/ahash
id: ahash
name: ahash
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
summary: Non-cryptographic hash function for hash maps; pure computation.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/tkaitchuck/ahash
dependencies:
  - target: crates/bincode
    constraint: ^1.3.3
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: build
  - target: crates/cfg-if
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: runtime
  - target: crates/const-random
    constraint: ^0.1.17
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: runtime
  - target: crates/criterion
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: build
  - target: crates/fnv
    constraint: ^1.0.5
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: build
  - target: crates/fxhash
    constraint: ^0.2.1
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: build
  - target: crates/getrandom
    constraint: ">=0.3.1, <0.5"
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: runtime
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: runtime
  - target: crates/hashbrown
    constraint: ^0.14.3
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: build
  - target: crates/hex
    constraint: ^0.4.2
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: build
  - target: crates/no-panic
    constraint: ^0.1.10
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: build
  - target: crates/once_cell
    constraint: ^1.18.0
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: runtime
  - target: crates/pcg-mwc
    constraint: ^0.2.1
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: build
  - target: crates/portable-atomic
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: runtime
  - target: crates/rand
    constraint: ^0.8.5
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: build
  - target: crates/seahash
    constraint: ^4.0
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0.117
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: runtime
  - target: crates/serde_json
    constraint: ^1.0.59
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: build
  - target: crates/smallvec
    constraint: ^1.13.1
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: build
  - target: crates/version_check
    constraint: ^0.9.4
    usage: possible
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: build
  - target: crates/zerocopy
    constraint: ^0.8.24
    usage: runtime
    source: https://index.crates.io/ah/as/ahash
    basis: declared
    phase: runtime
---

Non-cryptographic hash function for hash maps; pure computation.
