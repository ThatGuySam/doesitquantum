---
schema_version: 3
description: More compact and efficient implementations of the standard synchronization primitives.
description_source: https://crates.io/api/v1/crates/parking_lot
latest_known_version: 0.13.0
latest_known_version_source: https://crates.io/api/v1/crates/parking_lot
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate provides in-process synchronization primitives.
aliases: []
registry: crates/parking_lot
dependencies:
  - target: crates/lock_api
    constraint: ^0.5.0
    usage: runtime
    source: https://index.crates.io/pa/rk/parking_lot
    basis: declared
    phase: runtime
  - target: crates/parking_lot_core
    constraint: ^0.10.0
    usage: runtime
    source: https://index.crates.io/pa/rk/parking_lot
    basis: declared
    phase: runtime
  - target: crates/postcard
    constraint: ^1.1.3
    usage: possible
    source: https://index.crates.io/pa/rk/parking_lot
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.10.2
    usage: possible
    source: https://index.crates.io/pa/rk/parking_lot
    basis: declared
    phase: build
id: "parking_lot"
name: "parking_lot"
kind: "package"
ecosystem: "crates"
vendor: "Amanieu"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for parking_lot
      published: null
      accessed: 2026-12-03
      quote: More compact and efficient implementations of the standard synchronization primitives.
    - url: https://docs.rs/crate/parking_lot/0.13.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: More compact and efficient implementations of the standard synchronization primitives.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for parking_lot
      published: null
      accessed: 2026-12-03
      quote: More compact and efficient implementations of the standard synchronization primitives.
    - url: https://docs.rs/crate/parking_lot/0.13.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: More compact and efficient implementations of the standard synchronization primitives.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
