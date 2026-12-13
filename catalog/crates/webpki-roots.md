---
schema_version: 3
description: Mozilla's CA root certificates for use with webpki.
description_source: https://crates.io/api/v1/crates/webpki-roots
latest_known_version: 1.0.12
latest_known_version_source: https://crates.io/api/v1/crates/webpki-roots
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate distributes certificate trust anchors for caller-owned verification.
aliases: []
registry: crates/webpki-roots
dependencies:
  - target: crates/aws-lc-rs
    constraint: ^1.15.2
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
  - target: crates/hex
    constraint: ^0.4.3
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
  - target: crates/percent-encoding
    constraint: ^2.3
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
  - target: crates/rcgen
    constraint: ^0.14.3
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
  - target: crates/rustls
    constraint: ^0.23
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
  - target: crates/rustls-pki-types
    constraint: ^1.8
    usage: runtime
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: runtime
  - target: crates/rustls-webpki
    constraint: ^0.103
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
  - target: crates/tokio
    constraint: ^1
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
  - target: crates/x509-parser
    constraint: ^0.18
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
  - target: crates/yasna
    constraint: ^0.6
    usage: possible
    source: https://index.crates.io/we/bp/webpki-roots
    basis: declared
    phase: build
id: "webpki-roots"
name: "webpki-roots"
kind: "package"
ecosystem: "crates"
vendor: "rustls"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates/webpki-roots
      title: crates.io publisher metadata for webpki-roots
      published: null
      accessed: 2026-12-03
      quote: Mozilla's CA root certificates for use with webpki
    - url: https://docs.rs/crate/webpki-roots/1.0.12
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Mozilla's CA root certificates for use with webpki
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates/webpki-roots
      title: crates.io publisher metadata for webpki-roots
      published: null
      accessed: 2026-12-03
      quote: Mozilla's CA root certificates for use with webpki
    - url: https://docs.rs/crate/webpki-roots/1.0.12
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Mozilla's CA root certificates for use with webpki
summary: "Supplies CA roots for a separate verifier."
last_verified: 2026-12-10
confidence: "primary"
---

Supplies CA roots for a separate verifier.
