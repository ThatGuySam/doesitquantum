---
schema_version: 3
description: A Rust port of Google's SwissTable hash map.
description_source: https://crates.io/api/v1/crates/hashbrown
latest_known_version: 0.17.2
latest_known_version_source: https://crates.io/api/v1/crates/hashbrown
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate implements an in-memory hash table.
aliases: []
registry: crates/hashbrown
dependencies:
  - target: crates/allocator-api2
    constraint: ^0.2.9
    usage: possible
    source: https://index.crates.io/ha/sh/hashbrown
    basis: declared
    phase: runtime
  - target: crates/bumpalo
    constraint: ^3.13.0
    usage: possible
    source: https://index.crates.io/ha/sh/hashbrown
    basis: declared
    phase: build
  - target: crates/criterion
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/ha/sh/hashbrown
    basis: declared
    phase: build
  - target: crates/equivalent
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/ha/sh/hashbrown
    basis: declared
    phase: runtime
  - target: crates/fnv
    constraint: ^1.0.7
    usage: possible
    source: https://index.crates.io/ha/sh/hashbrown
    basis: declared
    phase: build
  - target: crates/foldhash
    constraint: ^0.2.0
    usage: possible
    source: https://index.crates.io/ha/sh/hashbrown
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2.155
    usage: possible
    source: https://index.crates.io/ha/sh/hashbrown
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.9.0
    usage: possible
    source: https://index.crates.io/ha/sh/hashbrown
    basis: declared
    phase: build
  - target: crates/rayon
    constraint: ^1.2
    usage: possible
    source: https://index.crates.io/ha/sh/hashbrown
    basis: declared
    phase: build
  - target: crates/rayon
    constraint: ^1.9.0
    usage: possible
    source: https://index.crates.io/ha/sh/hashbrown
    basis: declared
    phase: runtime
  - target: crates/rustc-std-workspace-alloc
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/ha/sh/hashbrown
    basis: declared
    phase: runtime
  - target: crates/rustc-std-workspace-core
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/ha/sh/hashbrown
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0.220
    usage: possible
    source: https://index.crates.io/ha/sh/hashbrown
    basis: declared
    phase: runtime
  - target: crates/serde_core
    constraint: ^1.0.221
    usage: possible
    source: https://index.crates.io/ha/sh/hashbrown
    basis: declared
    phase: runtime
  - target: crates/serde_test
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/ha/sh/hashbrown
    basis: declared
    phase: build
id: "hashbrown"
name: "hashbrown"
kind: "package"
ecosystem: "crates"
vendor: "rust-lang"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for hashbrown
      published: null
      accessed: 2026-12-03
      quote: A Rust port of Google's SwissTable hash map
    - url: https://docs.rs/crate/hashbrown/0.17.2
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A Rust port of Google's SwissTable hash map
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for hashbrown
      published: null
      accessed: 2026-12-03
      quote: A Rust port of Google's SwissTable hash map
    - url: https://docs.rs/crate/hashbrown/0.17.2
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A Rust port of Google's SwissTable hash map
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
