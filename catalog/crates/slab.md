---
schema_version: 3
description: Pre-allocated storage for a uniform data type.
description_source: https://crates.io/api/v1/crates/slab
latest_known_version: 0.4.12
latest_known_version_source: https://crates.io/api/v1/crates/slab
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate supplies an in-memory collection with reusable indexes.
aliases: []
registry: crates/slab
dependencies:
  - target: crates/serde
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sl/ab/slab
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0.95
    usage: possible
    source: https://index.crates.io/sl/ab/slab
    basis: declared
    phase: runtime
  - target: crates/serde_test
    constraint: ^1
    usage: possible
    source: https://index.crates.io/sl/ab/slab
    basis: declared
    phase: build
id: "slab"
name: "slab"
kind: "package"
ecosystem: "crates"
vendor: "tokio-rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for slab
      published: null
      accessed: 2026-12-03
      quote: Pre-allocated storage for a uniform data type
    - url: https://docs.rs/crate/slab/0.4.12
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Pre-allocated storage for a uniform data type
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for slab
      published: null
      accessed: 2026-12-03
      quote: Pre-allocated storage for a uniform data type
    - url: https://docs.rs/crate/slab/0.4.12
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Pre-allocated storage for a uniform data type
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
