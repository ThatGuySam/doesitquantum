---
schema_version: 3
description: A native Rust encoder and decoder of TOML-formatted files and streams.
description_source: https://crates.io/api/v1/crates/toml
latest_known_version: 1.2.3+spec-1.1.0
latest_known_version_source: https://crates.io/api/v1/crates/toml
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: crates/toml
dependencies:
  - target: crates/anstream
    constraint: ^1.0.0
    usage: possible
    source: https://crates.io/api/v1/crates/toml/1.2.3+spec-1.1.0/dependencies
  - target: crates/anstyle
    constraint: ^1.0.14
    usage: possible
    source: https://crates.io/api/v1/crates/toml/1.2.3+spec-1.1.0/dependencies
  - target: crates/foldhash
    constraint: ^0.2.0
    usage: possible
    source: https://crates.io/api/v1/crates/toml/1.2.3+spec-1.1.0/dependencies
  - target: crates/indexmap
    constraint: ^2.13.0
    usage: possible
    source: https://crates.io/api/v1/crates/toml/1.2.3+spec-1.1.0/dependencies
  - target: crates/serde_core
    constraint: ^1.0.228
    usage: possible
    source: https://crates.io/api/v1/crates/toml/1.2.3+spec-1.1.0/dependencies
  - target: crates/serde_spanned
    constraint: ^1.1.3
    usage: runtime
    source: https://crates.io/api/v1/crates/toml/1.2.3+spec-1.1.0/dependencies
  - target: crates/toml_datetime
    constraint: ^1.1.3
    usage: runtime
    source: https://crates.io/api/v1/crates/toml/1.2.3+spec-1.1.0/dependencies
  - target: crates/toml_parser
    constraint: ^1.1.7
    usage: possible
    source: https://crates.io/api/v1/crates/toml/1.2.3+spec-1.1.0/dependencies
  - target: crates/toml_writer
    constraint: ^1.2.0
    usage: possible
    source: https://crates.io/api/v1/crates/toml/1.2.3+spec-1.1.0/dependencies
  - target: crates/winnow
    constraint: ^1.0.0
    usage: possible
    source: https://crates.io/api/v1/crates/toml/1.2.3+spec-1.1.0/dependencies
id: "toml"
name: "toml"
kind: "package"
ecosystem: "crates"
vendor: "toml-rs"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for toml"
      published: null
      accessed: "2026-12-03"
      quote: "A native Rust encoder and decoder of TOML-formatted files and streams. Provides implementations of the standard Serialize/Deserialize traits for TOML data to"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for toml"
      published: null
      accessed: "2026-12-03"
      quote: "A native Rust encoder and decoder of TOML-formatted files and streams. Provides implementations of the standard Serialize/Deserialize traits for TOML data to"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
