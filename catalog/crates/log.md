---
schema_version: 3
description: A lightweight logging facade for Rust.
description_source: https://crates.io/api/v1/crates/log
latest_known_version: 0.4.35
latest_known_version_source: https://crates.io/api/v1/crates/log
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate defines a logging facade and sends records to the logger implementation selected by the caller.
aliases: []
registry: crates/log
dependencies:
  - target: crates/proc-macro2
    constraint: ^1.0.63
    usage: possible
    source: https://index.crates.io/3/l/log
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/3/l/log
    basis: declared
    phase: build
  - target: crates/serde_core
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/3/l/log
    basis: declared
    phase: runtime
  - target: crates/serde_json
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/3/l/log
    basis: declared
    phase: build
  - target: crates/serde_test
    constraint: ^1.0
    usage: possible
    source: https://index.crates.io/3/l/log
    basis: declared
    phase: build
  - target: crates/sval
    constraint: ^2.16
    usage: possible
    source: https://index.crates.io/3/l/log
    basis: declared
    phase: both
  - target: crates/sval_derive
    constraint: ^2.16
    usage: possible
    source: https://index.crates.io/3/l/log
    basis: declared
    phase: build
  - target: crates/sval_ref
    constraint: ^2.16
    usage: possible
    source: https://index.crates.io/3/l/log
    basis: declared
    phase: runtime
  - target: crates/value-bag
    constraint: ^1.12
    usage: possible
    source: https://index.crates.io/3/l/log
    basis: declared
    phase: both
id: "log"
name: "log"
kind: "package"
ecosystem: "crates"
vendor: "rust-lang"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for log
      published: null
      accessed: 2026-12-03
      quote: A lightweight logging facade for Rust
    - url: https://docs.rs/crate/log/0.4.35
      title: log 0.4.35 publisher documentation
      published: null
      accessed: 2026-12-10
      quote: A lightweight logging facade for Rust
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for log
      published: null
      accessed: 2026-12-03
      quote: A lightweight logging facade for Rust
    - url: https://docs.rs/crate/log/0.4.35
      title: log 0.4.35 publisher documentation
      published: null
      accessed: 2026-12-10
      quote: A lightweight logging facade for Rust
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
