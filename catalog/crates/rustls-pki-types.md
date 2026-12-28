---
schema_version: 3
description: The rustls-pki-types crate represents X.509 certificates, keys and related data for Rust libraries.
description_source: https://raw.githubusercontent.com/rustls/pki-types/26de75cf1eab9143c5a97faa1effca237b401b86/README.md
latest_known_version: 1.16.0
latest_known_version_source: https://index.crates.io/ru/st/rustls-pki-types
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-28
applicability:
  value: not-applicable
  reason_code: types-or-data-only
  reason: The crate supplies shared representations for certificates and keys used by other libraries.
aliases: []
registry: crates/rustls-pki-types
id: rustls-pki-types
name: rustls-pki-types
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
    - url: https://raw.githubusercontent.com/rustls/pki-types/26de75cf1eab9143c5a97faa1effca237b401b86/README.md
      title: rustls-pki-types 1.16.0 README
      published: null
      accessed: 2026-12-28
      quote: |-
        This crate provides types for representing X.509 certificates, keys and other types as commonly
        used in the rustls ecosystem.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/rustls/pki-types/26de75cf1eab9143c5a97faa1effca237b401b86/README.md
      title: rustls-pki-types 1.16.0 README
      published: null
      accessed: 2026-12-28
      quote: |-
        This crate provides types for representing X.509 certificates, keys and other types as commonly
        used in the rustls ecosystem.
summary: The shared data types do not negotiate key exchanges or sign data.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://github.com/rustls/pki-types
dependencies:
  - target: crates/crabgrind
    constraint: =0.1.9
    usage: possible
    source: https://index.crates.io/ru/st/rustls-pki-types
    basis: declared
    phase: build
  - target: crates/criterion
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/ru/st/rustls-pki-types
    basis: declared
    phase: build
  - target: crates/web-time
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ru/st/rustls-pki-types
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1
    usage: possible
    source: https://index.crates.io/ru/st/rustls-pki-types
    basis: declared
    phase: runtime
---

The shared data types do not negotiate key exchanges or sign data.

The crate represents DER and PEM data. Assess the TLS and certificate libraries that consume these types separately.
