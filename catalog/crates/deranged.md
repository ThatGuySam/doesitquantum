---
schema_version: 3
description: Ranged integers.
description_source: https://crates.io/api/v1/crates?sort=downloads&per_page=100&page=2
latest_known_version: 0.5.9
latest_known_version_source: https://index.crates.io/de/ra/deranged
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Ranged integer types; pure computation.
aliases: []
registry: crates/deranged
id: deranged
name: deranged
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
summary: Ranged integer types; pure computation.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/jhpratt/deranged
dependencies:
  - target: crates/deranged-macros
    constraint: =0.3.1
    usage: possible
    source: https://index.crates.io/de/ra/deranged
    basis: declared
    phase: runtime
  - target: crates/num-traits
    constraint: ^0.2.15
    usage: possible
    source: https://index.crates.io/de/ra/deranged
    basis: declared
    phase: runtime
  - target: crates/powerfmt
    constraint: ^0.2.0
    usage: possible
    source: https://index.crates.io/de/ra/deranged
    basis: declared
    phase: runtime
  - target: crates/quickcheck
    constraint: ^1.0.3
    usage: possible
    source: https://index.crates.io/de/ra/deranged
    basis: declared
    phase: runtime
  - target: crates/rand
    constraint: ^0.10.0
    usage: possible
    source: https://index.crates.io/de/ra/deranged
    basis: declared
    phase: both
  - target: crates/rand
    constraint: ^0.8.4
    usage: possible
    source: https://index.crates.io/de/ra/deranged
    basis: declared
    phase: both
  - target: crates/rand
    constraint: ^0.9.0
    usage: possible
    source: https://index.crates.io/de/ra/deranged
    basis: declared
    phase: both
  - target: crates/serde_core
    constraint: ^1.0.220
    usage: possible
    source: https://index.crates.io/de/ra/deranged
    basis: declared
    phase: runtime
  - target: crates/serde_json
    constraint: ^1.0.86
    usage: possible
    source: https://index.crates.io/de/ra/deranged
    basis: declared
    phase: build
  - target: crates/serde_test2
    constraint: ^2.0.0
    usage: possible
    source: https://index.crates.io/de/ra/deranged
    basis: declared
    phase: build
---

Ranged integer types; pure computation.
