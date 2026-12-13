---
schema_version: 3
description: A hash table with consistent order and fast iteration.
description_source: https://crates.io/api/v1/crates/indexmap
latest_known_version: 2.15.0
latest_known_version_source: https://index.crates.io/in/de/indexmap
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate implements insertion-ordered maps and sets in memory.
aliases: []
registry: crates/indexmap
dependencies:
  - target: crates/arbitrary
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/in/de/indexmap
    basis: declared
    phase: runtime
  - target: crates/borsh
    constraint: ^1.2
    usage: possible
    source: https://index.crates.io/in/de/indexmap
    basis: declared
    phase: runtime
  - target: crates/equivalent
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/in/de/indexmap
    basis: declared
    phase: runtime
  - target: crates/fastrand
    constraint: ^2
    usage: possible
    source: https://index.crates.io/in/de/indexmap
    basis: declared
    phase: build
  - target: crates/fnv
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/in/de/indexmap
    basis: declared
    phase: build
  - target: crates/hashbrown
    constraint: ^0.17
    usage: runtime
    source: https://index.crates.io/in/de/indexmap
    basis: declared
    phase: runtime
  - target: crates/itertools
    constraint: ^0.15
    usage: possible
    source: https://index.crates.io/in/de/indexmap
    basis: declared
    phase: build
  - target: crates/quickcheck
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/in/de/indexmap
    basis: declared
    phase: runtime
  - target: crates/quickcheck
    constraint: ^1.1
    usage: possible
    source: https://index.crates.io/in/de/indexmap
    basis: declared
    phase: build
  - target: crates/rayon
    constraint: ^1.9
    usage: possible
    source: https://index.crates.io/in/de/indexmap
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/in/de/indexmap
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0.220
    usage: possible
    source: https://index.crates.io/in/de/indexmap
    basis: declared
    phase: runtime
  - target: crates/serde_core
    constraint: ^1.0.220
    usage: possible
    source: https://index.crates.io/in/de/indexmap
    basis: declared
    phase: runtime
  - target: crates/sval
    constraint: ^2
    usage: possible
    source: https://index.crates.io/in/de/indexmap
    basis: declared
    phase: runtime
id: "indexmap"
name: "indexmap"
kind: "package"
ecosystem: "crates"
vendor: "indexmap-rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for indexmap
      published: null
      accessed: 2026-12-03
      quote: A hash table with consistent order and fast iteration.
    - url: https://docs.rs/crate/indexmap/2.14.2
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A hash table with consistent order and fast iteration.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for indexmap
      published: null
      accessed: 2026-12-03
      quote: A hash table with consistent order and fast iteration.
    - url: https://docs.rs/crate/indexmap/2.14.2
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A hash table with consistent order and fast iteration.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
