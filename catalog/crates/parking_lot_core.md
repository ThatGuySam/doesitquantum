---
schema_version: 3
description: An advanced API for creating custom synchronization primitives.
description_source: https://crates.io/api/v1/crates/parking_lot_core
latest_known_version: 0.10.0
latest_known_version_source: https://crates.io/api/v1/crates/parking_lot_core
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate implements the primitives used to build synchronization locks.
aliases: []
registry: crates/parking_lot_core
dependencies:
  - target: crates/backtrace
    constraint: ^0.3.76
    usage: possible
    source: https://index.crates.io/pa/rk/parking_lot_core
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2.189
    usage: possible
    source: https://index.crates.io/pa/rk/parking_lot_core
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2.191
    usage: possible
    source: https://index.crates.io/pa/rk/parking_lot_core
    basis: declared
    phase: runtime
  - target: crates/petgraph
    constraint: ^0.8.3
    usage: possible
    source: https://index.crates.io/pa/rk/parking_lot_core
    basis: declared
    phase: runtime
  - target: crates/redox_syscall
    constraint: ^0.9.2
    usage: possible
    source: https://index.crates.io/pa/rk/parking_lot_core
    basis: declared
    phase: runtime
  - target: crates/smallvec
    constraint: ^1.15.2
    usage: runtime
    source: https://index.crates.io/pa/rk/parking_lot_core
    basis: declared
    phase: runtime
  - target: crates/windows-link
    constraint: ^0.2.1
    usage: possible
    source: https://index.crates.io/pa/rk/parking_lot_core
    basis: declared
    phase: runtime
id: "parking_lot_core"
name: "parking_lot_core"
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
      title: crates.io publisher metadata for parking_lot_core
      published: null
      accessed: 2026-12-03
      quote: An advanced API for creating custom synchronization primitives.
    - url: https://docs.rs/crate/parking_lot_core/0.10.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: An advanced API for creating custom synchronization primitives.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for parking_lot_core
      published: null
      accessed: 2026-12-03
      quote: An advanced API for creating custom synchronization primitives.
    - url: https://docs.rs/crate/parking_lot_core/0.10.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: An advanced API for creating custom synchronization primitives.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
