---
schema_version: 3
description: The serde_urlencoded crate converts Rust values to and from URL-encoded form data using Serde.
description_source: https://raw.githubusercontent.com/nox/serde_urlencoded/d8bc15d16adf6b3ba6ae46d199d7109cf5079efa/README.md
latest_known_version: 0.7.1
latest_known_version_source: https://index.crates.io/se/rd/serde_urlencoded
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-28
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The form encoder and decoder convert data locally without opening a connection.
aliases: []
registry: crates/serde_urlencoded
id: serde_urlencoded
name: serde_urlencoded
kind: package
ecosystem: crates
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/nox/serde_urlencoded/d8bc15d16adf6b3ba6ae46d199d7109cf5079efa/README.md
      title: serde_urlencoded 0.7.1 README
      published: null
      accessed: 2026-12-28
      quote: |-
        This crate is a Rust library for serialising to and deserialising from
        the [`application/x-www-form-urlencoded`][urlencoded] format.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/nox/serde_urlencoded/d8bc15d16adf6b3ba6ae46d199d7109cf5079efa/README.md
      title: serde_urlencoded 0.7.1 README
      published: null
      accessed: 2026-12-28
      quote: |-
        This crate is a Rust library for serialising to and deserialising from
        the [`application/x-www-form-urlencoded`][urlencoded] format.
summary: Form encoding and decoding involve neither key exchange nor signing.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://github.com/nox/serde_urlencoded
dependencies:
  - target: crates/form_urlencoded
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/se/rd/serde_urlencoded
    basis: declared
    phase: runtime
  - target: crates/itoa
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/se/rd/serde_urlencoded
    basis: declared
    phase: runtime
  - target: crates/ryu
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/se/rd/serde_urlencoded
    basis: declared
    phase: runtime
  - target: crates/serde
    constraint: ^1.0.69
    usage: runtime
    source: https://index.crates.io/se/rd/serde_urlencoded
    basis: declared
    phase: runtime
  - target: crates/serde_derive
    constraint: ^1
    usage: possible
    source: https://index.crates.io/se/rd/serde_urlencoded
    basis: declared
    phase: build
---

Form encoding and decoding involve neither key exchange nor signing.

The calling application chooses how to transmit the encoded data.
