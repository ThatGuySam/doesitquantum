---
schema_version: 3
description: A native Rust encoder and decoder of TOML-formatted files and streams.
description_source: https://crates.io/api/v1/crates/toml
latest_known_version: 1.2.3+spec-1.1.0
latest_known_version_source: https://crates.io/api/v1/crates/toml
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate decodes and encodes TOML documents.
aliases: []
registry: crates/toml
dependencies:
  - target: crates/anstream
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: runtime
  - target: crates/anstyle
    constraint: ^1.0.14
    usage: possible
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: runtime
  - target: crates/foldhash
    constraint: ^0.2.0
    usage: possible
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: runtime
  - target: crates/indexmap
    constraint: ^2.13.0
    usage: possible
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: runtime
  - target: crates/itertools
    constraint: ^0.15.0
    usage: possible
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0.228
    usage: possible
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: build
  - target: crates/serde-untagged
    constraint: ^0.1.9
    usage: possible
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: build
  - target: crates/serde_core
    constraint: ^1.0.228
    usage: possible
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: runtime
  - target: crates/serde_json
    constraint: ^1.0.149
    usage: possible
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: build
  - target: crates/serde_spanned
    constraint: ^1.1.3
    usage: runtime
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: runtime
  - target: crates/snapbox
    constraint: ^1.1.0
    usage: possible
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: build
  - target: crates/toml-test-data
    constraint: ^2.14.1
    usage: possible
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: build
  - target: crates/toml-test-harness
    constraint: ^1.14.1
    usage: possible
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: build
  - target: crates/toml_datetime
    constraint: ^1.1.3
    usage: runtime
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: runtime
  - target: crates/toml_parser
    constraint: ^1.1.7
    usage: possible
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: runtime
  - target: crates/toml_writer
    constraint: ^1.2.0
    usage: possible
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: runtime
  - target: crates/walkdir
    constraint: ^2.5.0
    usage: possible
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: build
  - target: crates/winnow
    constraint: ^1.0.0
    usage: possible
    source: https://index.crates.io/to/ml/toml
    basis: declared
    phase: runtime
id: "toml"
name: "toml"
kind: "package"
ecosystem: "crates"
vendor: "toml-rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for toml
      published: null
      accessed: 2026-12-03
      quote: A native Rust encoder and decoder of TOML-formatted files and streams. Provides implementations of the standard Serialize/Deserialize traits for TOML data to
    - url: https://docs.rs/crate/toml/1.2.3%2Bspec-1.1.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: |-
        A native Rust encoder and decoder of TOML-formatted files and streams. Provides
        implementations of the standard Serialize/Deserialize traits for TOML data to
        facilitate deserializing and serializing Rust structures.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates?sort=downloads&per_page=100
      title: crates.io publisher metadata for toml
      published: null
      accessed: 2026-12-03
      quote: A native Rust encoder and decoder of TOML-formatted files and streams. Provides implementations of the standard Serialize/Deserialize traits for TOML data to
    - url: https://docs.rs/crate/toml/1.2.3%2Bspec-1.1.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: |-
        A native Rust encoder and decoder of TOML-formatted files and streams. Provides
        implementations of the standard Serialize/Deserialize traits for TOML data to
        facilitate deserializing and serializing Rust structures.
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
