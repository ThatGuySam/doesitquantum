---
schema_version: 3
description: The serde_json crate converts between JSON and Rust data structures using Serde.
description_source: https://raw.githubusercontent.com/serde-rs/json/v1.0.157/README.md
latest_known_version: 1.0.157
latest_known_version_source: https://crates.io/api/v1/crates/serde_json
latest_known_version_checked: 2026-12-08
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate converts caller-supplied data between Rust values and JSON.
aliases: []
registry: crates/serde_json
dependencies:
  - target: crates/automod
    constraint: ^1.0.11
    usage: possible
    source: https://index.crates.io/se/rd/serde_json
    basis: declared
    phase: build
  - target: crates/foldhash
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/se/rd/serde_json
    basis: declared
    phase: runtime
  - target: crates/indexmap
    constraint: ^2.2.3
    usage: possible
    source: https://index.crates.io/se/rd/serde_json
    basis: declared
    phase: runtime
  - target: crates/indoc
    constraint: ^2.0.2
    usage: possible
    source: https://index.crates.io/se/rd/serde_json
    basis: declared
    phase: build
  - target: crates/itoa
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/se/rd/serde_json
    basis: declared
    phase: runtime
  - target: crates/memchr
    constraint: ^2
    usage: runtime
    source: https://index.crates.io/se/rd/serde_json
    basis: declared
    phase: runtime
  - target: crates/ref-cast
    constraint: ^1.0.18
    usage: possible
    source: https://index.crates.io/se/rd/serde_json
    basis: declared
    phase: build
  - target: crates/rustversion
    constraint: ^1.0.13
    usage: possible
    source: https://index.crates.io/se/rd/serde_json
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0.194
    usage: possible
    source: https://index.crates.io/se/rd/serde_json
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0.220
    usage: possible
    source: https://index.crates.io/se/rd/serde_json
    basis: declared
    phase: runtime
  - target: crates/serde_bytes
    constraint: ^0.11.10
    usage: possible
    source: https://index.crates.io/se/rd/serde_json
    basis: declared
    phase: build
  - target: crates/serde_core
    constraint: ^1.0.220
    usage: runtime
    source: https://index.crates.io/se/rd/serde_json
    basis: declared
    phase: runtime
  - target: crates/serde_derive
    constraint: ^1.0.166
    usage: possible
    source: https://index.crates.io/se/rd/serde_json
    basis: declared
    phase: build
  - target: crates/serde_stacker
    constraint: ^0.1.8
    usage: possible
    source: https://index.crates.io/se/rd/serde_json
    basis: declared
    phase: build
  - target: crates/trybuild
    constraint: ^1.0.125
    usage: possible
    source: https://index.crates.io/se/rd/serde_json
    basis: declared
    phase: build
  - target: crates/zmij
    constraint: ^1.0
    usage: runtime
    source: https://index.crates.io/se/rd/serde_json
    basis: declared
    phase: runtime
id: "serde_json"
name: "serde_json"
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
    - url: https://crates.io/api/v1/crates/serde_json
      title: crates.io publisher metadata for serde_json
      published: null
      accessed: 2026-12-08
      quote: A JSON serialization file format
    - url: https://docs.rs/crate/serde_json/1.0.157
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A JSON serialization file format
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates/serde_json
      title: crates.io publisher metadata for serde_json
      published: null
      accessed: 2026-12-08
      quote: A JSON serialization file format
    - url: https://github.com/serde-rs/json/releases/tag/v1.0.157
      title: serde_json v1.0.157 release
      published: null
      accessed: 2026-12-08
      quote: v1.0.157
    - url: https://docs.rs/crate/serde_json/1.0.157
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A JSON serialization file format
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
