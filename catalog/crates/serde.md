---
schema_version: 3
description: A generic serialization/deserialization framework.
description_source: https://crates.io/api/v1/crates/serde
latest_known_version: 1.0.230
latest_known_version_source: https://index.crates.io/se/rd/serde
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate defines serialization and deserialization traits.
aliases: []
registry: crates/serde
dependencies:
  - target: crates/serde_core
    constraint: =1.0.230
    usage: runtime
    source: https://index.crates.io/se/rd/serde
    basis: declared
    phase: runtime
  - target: crates/serde_derive
    constraint: ^1
    usage: possible
    source: https://index.crates.io/se/rd/serde
    basis: declared
    phase: runtime
id: "serde"
name: "serde"
kind: "package"
ecosystem: "crates"
vendor: "serde-rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for serde
      published: null
      accessed: 2026-12-03
      quote: A generic serialization/deserialization framework
    - url: https://docs.rs/crate/serde/1.0.230
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A generic serialization/deserialization framework
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for serde
      published: null
      accessed: 2026-12-03
      quote: A generic serialization/deserialization framework
    - url: https://docs.rs/crate/serde/1.0.230
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A generic serialization/deserialization framework
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
