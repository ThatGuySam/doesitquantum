---
schema_version: 3
description: A macro for declaring lazily evaluated statics in Rust.
description_source: https://crates.io/api/v1/crates/lazy_static
latest_known_version: 1.5.1
latest_known_version_source: https://crates.io/api/v1/crates/lazy_static
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate defines lazily initialized static values.
aliases: []
registry: crates/lazy_static
dependencies:
  - target: crates/doc-comment
    constraint: ^0.3.1
    usage: possible
    source: https://index.crates.io/la/zy/lazy_static
    basis: declared
    phase: build
  - target: crates/spin
    constraint: ^0.9.8
    usage: possible
    source: https://index.crates.io/la/zy/lazy_static
    basis: declared
    phase: runtime
  - target: crates/trybuild
    constraint: ^1
    usage: possible
    source: https://index.crates.io/la/zy/lazy_static
    basis: declared
    phase: build
id: "lazy_static"
name: "lazy_static"
kind: "package"
ecosystem: "crates"
vendor: "rust-lang-nursery"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for lazy_static
      published: null
      accessed: 2026-12-03
      quote: A macro for declaring lazily evaluated statics in Rust.
    - url: https://docs.rs/crate/lazy_static/1.5.1
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A macro for declaring lazily evaluated statics in Rust.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for lazy_static
      published: null
      accessed: 2026-12-03
      quote: A macro for declaring lazily evaluated statics in Rust.
    - url: https://docs.rs/crate/lazy_static/1.5.1
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A macro for declaring lazily evaluated statics in Rust.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
