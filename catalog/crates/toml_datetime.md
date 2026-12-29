---
schema_version: 3
description: A TOML-compatible datetime type.
description_source: https://crates.io/api/v1/crates/toml_datetime
latest_known_version: 1.1.3+spec-1.1.0
latest_known_version_source: https://crates.io/api/v1/crates/toml_datetime
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate represents date and time values from TOML.
aliases: []
registry: crates/toml_datetime
dependencies:
  - target: crates/serde_core
    constraint: ^1.0.228
    usage: possible
    source: https://index.crates.io/to/ml/toml_datetime
    basis: declared
    phase: runtime
  - target: crates/snapbox
    constraint: ^1.1.0
    usage: possible
    source: https://index.crates.io/to/ml/toml_datetime
    basis: declared
    phase: build
id: "toml_datetime"
name: "toml_datetime"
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
    - url: https://crates.io/api/v1/crates/toml_datetime/1.1.3+spec-1.1.0
      title: crates.io publisher metadata for toml_datetime
      published: null
      accessed: 2026-12-29
      quote: A TOML-compatible datetime type
    - url: https://docs.rs/crate/toml_datetime/1.1.3%2Bspec-1.1.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A TOML-compatible datetime type
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates/toml_datetime/1.1.3+spec-1.1.0
      title: crates.io publisher metadata for toml_datetime
      published: null
      accessed: 2026-12-29
      quote: A TOML-compatible datetime type
    - url: https://docs.rs/crate/toml_datetime/1.1.3%2Bspec-1.1.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: A TOML-compatible datetime type
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
