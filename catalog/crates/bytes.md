---
schema_version: 3
description: Types and traits for working with bytes.
description_source: https://crates.io/api/v1/crates/bytes
latest_known_version: 1.12.2
latest_known_version_source: https://crates.io/api/v1/crates/bytes
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate provides byte buffers and interfaces for manipulating them.
aliases: []
registry: crates/bytes
dependencies:
  - target: crates/loom
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/by/te/bytes
    basis: declared
    phase: build
  - target: crates/portable-atomic
    constraint: ^1.3
    usage: possible
    source: https://index.crates.io/by/te/bytes
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0.70
    usage: possible
    source: https://index.crates.io/by/te/bytes
    basis: declared
    phase: runtime
  - target: crates/serde_test
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/by/te/bytes
    basis: declared
    phase: build
id: "bytes"
name: "bytes"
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
      title: crates.io publisher metadata for bytes
      published: null
      accessed: 2026-12-03
      quote: Types and traits for working with bytes
    - url: https://docs.rs/crate/bytes/1.12.2
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Types and traits for working with bytes
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for bytes
      published: null
      accessed: 2026-12-03
      quote: Types and traits for working with bytes
    - url: https://docs.rs/crate/bytes/1.12.2
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Types and traits for working with bytes
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
