---
schema_version: 3
description: Single assignment cells and lazy values.
description_source: https://crates.io/api/v1/crates/once_cell
latest_known_version: 1.21.4
latest_known_version_source: https://crates.io/api/v1/crates/once_cell
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate provides cells that initialize their stored value once.
aliases: []
registry: crates/once_cell
dependencies:
  - target: crates/critical-section
    constraint: ^1.1.3
    usage: possible
    source: https://index.crates.io/on/ce/once_cell
    basis: declared
    phase: both
  - target: crates/parking_lot_core
    constraint: ^0.9.10
    usage: possible
    source: https://index.crates.io/on/ce/once_cell
    basis: declared
    phase: runtime
  - target: crates/portable-atomic
    constraint: ^1.8
    usage: possible
    source: https://index.crates.io/on/ce/once_cell
    basis: declared
    phase: runtime
  - target: crates/regex
    constraint: ^1.10.6
    usage: possible
    source: https://index.crates.io/on/ce/once_cell
    basis: declared
    phase: build
id: "once_cell"
name: "once_cell"
kind: "package"
ecosystem: "crates"
vendor: "matklad"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for once_cell
      published: null
      accessed: 2026-12-03
      quote: Single assignment cells and lazy values.
    - url: https://docs.rs/crate/once_cell/1.21.4
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Single assignment cells and lazy values.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for once_cell
      published: null
      accessed: 2026-12-03
      quote: Single assignment cells and lazy values.
    - url: https://docs.rs/crate/once_cell/1.21.4
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Single assignment cells and lazy values.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
