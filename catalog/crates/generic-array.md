---
schema_version: 3
description: Generic types implementing functionality of arrays.
description_source: https://crates.io/api/v1/crates/generic-array
latest_known_version: 1.4.5
latest_known_version_source: https://crates.io/api/v1/crates/generic-array
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate defines fixed-length arrays using type-level lengths.
aliases: []
registry: crates/generic-array
dependencies:
  - target: crates/aes
    constraint: ^0.8.4
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: build
  - target: crates/arbitrary
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: runtime
  - target: crates/as-slice
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: runtime
  - target: crates/bincode
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: build
  - target: crates/bitvec
    constraint: =1.0.1
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: runtime
  - target: crates/bytecheck
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: both
  - target: crates/bytemuck
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: runtime
  - target: crates/const-default
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: runtime
  - target: crates/criterion
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: build
  - target: crates/faster-hex
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: runtime
  - target: crates/generic-array
    constraint: ^0.14
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: runtime
  - target: crates/hybrid-array
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: runtime
  - target: crates/rand
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: build
  - target: crates/rkyv
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: both
  - target: crates/rustversion
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: runtime
  - target: crates/serde_core
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: runtime
  - target: crates/serde_json
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: build
  - target: crates/subtle
    constraint: ^2
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: runtime
  - target: crates/typenum
    constraint: ^1.20.1
    usage: runtime
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ge/ne/generic-array
    basis: declared
    phase: runtime
id: "generic-array"
name: "generic-array"
kind: "package"
ecosystem: "crates"
vendor: "fizyk20"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for generic-array
      published: null
      accessed: 2026-12-03
      quote: Generic types implementing functionality of arrays
    - url: https://docs.rs/crate/generic-array/1.4.5
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Generic types implementing functionality of arrays
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for generic-array
      published: null
      accessed: 2026-12-03
      quote: Generic types implementing functionality of arrays
    - url: https://docs.rs/crate/generic-array/1.4.5
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Generic types implementing functionality of arrays
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
