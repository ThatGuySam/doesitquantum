---
schema_version: 3
description: Fast integer primitive to string conversion.
description_source: https://crates.io/api/v1/crates/itoa
latest_known_version: 1.0.19
latest_known_version_source: https://crates.io/api/v1/crates/itoa
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate formats integers as text.
aliases: []
registry: crates/itoa
dependencies:
  - target: crates/criterion
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/it/oa/itoa
    basis: declared
    phase: build
  - target: crates/no-panic
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/it/oa/itoa
    basis: declared
    phase: runtime
id: "itoa"
name: "itoa"
kind: "package"
ecosystem: "crates"
vendor: "dtolnay"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for itoa
      published: null
      accessed: 2026-12-03
      quote: Fast integer primitive to string conversion
    - url: https://docs.rs/crate/itoa/1.0.19
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Fast integer primitive to string conversion
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for itoa
      published: null
      accessed: 2026-12-03
      quote: Fast integer primitive to string conversion
    - url: https://docs.rs/crate/itoa/1.0.19
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Fast integer primitive to string conversion
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
