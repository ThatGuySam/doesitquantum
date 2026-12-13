---
schema_version: 3
description: Application-level tracing for Rust.
description_source: https://crates.io/api/v1/crates/tracing
latest_known_version: 0.1.44
latest_known_version_source: https://crates.io/api/v1/crates/tracing
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate provides instrumentation events and spans for caller-installed subscribers.
aliases: []
registry: crates/tracing
dependencies:
  - target: crates/criterion
    constraint: ^0.3.6
    usage: possible
    source: https://index.crates.io/tr/ac/tracing
    basis: declared
    phase: build
  - target: crates/futures
    constraint: ^0.3.21
    usage: possible
    source: https://index.crates.io/tr/ac/tracing
    basis: declared
    phase: build
  - target: crates/log
    constraint: ^0.4.17
    usage: possible
    source: https://index.crates.io/tr/ac/tracing
    basis: declared
    phase: both
  - target: crates/pin-project-lite
    constraint: ^0.2.9
    usage: runtime
    source: https://index.crates.io/tr/ac/tracing
    basis: declared
    phase: runtime
  - target: crates/tracing-attributes
    constraint: ^0.1.31
    usage: possible
    source: https://index.crates.io/tr/ac/tracing
    basis: declared
    phase: runtime
  - target: crates/tracing-core
    constraint: ^0.1.36
    usage: runtime
    source: https://index.crates.io/tr/ac/tracing
    basis: declared
    phase: runtime
  - target: crates/wasm-bindgen-test
    constraint: ^0.3.38
    usage: possible
    source: https://index.crates.io/tr/ac/tracing
    basis: declared
    phase: build
id: "tracing"
name: "tracing"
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
      title: crates.io publisher metadata for tracing
      published: null
      accessed: 2026-12-03
      quote: Application-level tracing for Rust.
    - url: https://docs.rs/crate/tracing/0.1.44
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Application-level tracing for Rust.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for tracing
      published: null
      accessed: 2026-12-03
      quote: Application-level tracing for Rust.
    - url: https://docs.rs/crate/tracing/0.1.44
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Application-level tracing for Rust.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
