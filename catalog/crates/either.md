---
schema_version: 3
description: The enum Either with variants Left and Right is a general purpose sum type with two cases.
description_source: https://crates.io/api/v1/crates/either
latest_known_version: 1.19.0
latest_known_version_source: https://crates.io/api/v1/crates/either
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate provides the Either sum type and its adapters.
aliases: []
registry: crates/either
dependencies:
  - target: crates/serde
    constraint: ^1.0.95
    usage: possible
    source: https://index.crates.io/ei/th/either
    basis: declared
    phase: runtime
  - target: crates/serde_json
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/ei/th/either
    basis: declared
    phase: build
id: "either"
name: "either"
kind: "package"
ecosystem: "crates"
vendor: "rayon-rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for either
      published: null
      accessed: 2026-12-03
      quote: The enum `Either` with variants `Left` and `Right` is a general purpose sum type with two cases.
    - url: https://docs.rs/crate/either/1.19.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: The enum `Either` with variants `Left` and `Right` is a general purpose sum type with two cases.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for either
      published: null
      accessed: 2026-12-03
      quote: The enum `Either` with variants `Left` and `Right` is a general purpose sum type with two cases.
    - url: https://docs.rs/crate/either/1.19.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: The enum `Either` with variants `Left` and `Right` is a general purpose sum type with two cases.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
