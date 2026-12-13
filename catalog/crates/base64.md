---
schema_version: 3
description: Encodes and decodes base64 as bytes or utf8.
description_source: https://crates.io/api/v1/crates/base64
latest_known_version: 0.23.1
latest_known_version_source: https://crates.io/api/v1/crates/base64
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented operation does not open network connections or use public keys.
aliases: []
registry: crates/base64
dependencies:
  - target: crates/clap
    constraint: ^4.6.4
    usage: possible
    source: https://index.crates.io/ba/se/base64
    basis: declared
    phase: build
  - target: crates/criterion
    constraint: ^0.7.0
    usage: possible
    source: https://index.crates.io/ba/se/base64
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.10.2
    usage: possible
    source: https://index.crates.io/ba/se/base64
    basis: declared
    phase: build
  - target: crates/rstest
    constraint: ^0.26.1
    usage: possible
    source: https://index.crates.io/ba/se/base64
    basis: declared
    phase: build
  - target: crates/rstest_reuse
    constraint: ^0.7.0
    usage: possible
    source: https://index.crates.io/ba/se/base64
    basis: declared
    phase: build
  - target: crates/strum
    constraint: ^0.28.0
    usage: possible
    source: https://index.crates.io/ba/se/base64
    basis: declared
    phase: build
id: "base64"
name: base64 (Rust crate)
kind: "package"
ecosystem: "crates"
vendor: "marshallpierce"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for base64"
      published: null
      accessed: "2026-12-03"
      quote: "encodes and decodes base64 as bytes or utf8"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates?sort=downloads&per_page=100"
      title: "crates.io publisher metadata for base64"
      published: null
      accessed: "2026-12-03"
      quote: "encodes and decodes base64 as bytes or utf8"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
