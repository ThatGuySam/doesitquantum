---
schema_version: 3
description: Core primitives for application-level tracing.
description_source: https://crates.io/api/v1/crates/tracing-core
latest_known_version: 0.1.36
latest_known_version_source: https://crates.io/api/v1/crates/tracing-core
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate provides the in-process interfaces for tracing metadata and event dispatch.
aliases: []
registry: crates/tracing-core
dependencies:
  - target: crates/once_cell
    constraint: ^1.13.0
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-core
    basis: declared
  - target: crates/valuable
    constraint: ^0.1.0
    usage: possible
    source: https://index.crates.io/tr/ac/tracing-core
    basis: declared
id: "tracing-core"
name: "tracing-core"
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
      title: crates.io publisher metadata for tracing-core
      published: null
      accessed: 2026-12-03
      quote: Core primitives for application-level tracing.
    - url: https://docs.rs/crate/tracing-core/0.1.36
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Core primitives for application-level tracing.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for tracing-core
      published: null
      accessed: 2026-12-03
      quote: Core primitives for application-level tracing.
    - url: https://docs.rs/crate/tracing-core/0.1.36
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Core primitives for application-level tracing.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
