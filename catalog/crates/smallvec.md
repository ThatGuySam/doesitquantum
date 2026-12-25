---
schema_version: 3
description: Smallvec provides Rust vectors that keep small numbers of elements inline.
description_source: https://crates.io/api/v1/crates/smallvec
latest_known_version: 2.0.0
latest_known_version_source: https://index.crates.io/sm/al/smallvec
latest_known_version_checked: 2026-12-25
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate stores vector elements inline until the collection grows past its inline capacity.
aliases: []
registry: crates/smallvec
dependencies:
  - target: crates/add-syntax
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/arbitrary
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/arrayvec
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/borsh
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/bytemuck
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/bytes
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/defmt
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/encase
    constraint: ^0.13
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/equivalent
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/heapless
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/iai-callgrind
    constraint: ^0.16
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: build
  - target: crates/malloc_size_of
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/proptest
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/rayon
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/rkyv
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/schemars
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/serde_core
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/serde_test
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: build
  - target: crates/stable_deref_trait
    constraint: ^1.2
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/tinyvec
    constraint: ^1.13
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/zerocopy
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sm/al/smallvec
    basis: declared
    phase: runtime
id: "smallvec"
name: "smallvec"
kind: "package"
ecosystem: "crates"
vendor: "smallvec"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for smallvec
      published: null
      accessed: 2026-12-03
      quote: "'Small vector' optimization: store up to a small number of items on the stack"
    - url: https://docs.rs/crate/smallvec/1.16.6
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: "'Small vector' optimization: store up to a small number of items on the stack"
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for smallvec
      published: null
      accessed: 2026-12-03
      quote: "'Small vector' optimization: store up to a small number of items on the stack"
    - url: https://docs.rs/crate/smallvec/1.16.6
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: "'Small vector' optimization: store up to a small number of items on the stack"
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
