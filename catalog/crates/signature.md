---
schema_version: 3
description: Traits for cryptographic signature algorithms (e.g. ECDSA, Ed25519).
description_source: https://crates.io/api/v1/crates/signature
latest_known_version: 3.0.0
latest_known_version_source: https://crates.io/api/v1/crates/signature
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The crate defines interfaces for caller-supplied implementations of digital signatures.
aliases: []
registry: crates/signature
dependencies:
  - target: crates/digest
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/si/gn/signature
    basis: declared
    phase: runtime
  - target: crates/rand_core
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/si/gn/signature
    basis: declared
    phase: runtime
id: "signature"
name: "signature"
kind: "package"
ecosystem: "crates"
vendor: "RustCrypto"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates/signature
      title: crates.io publisher metadata for signature
      published: null
      accessed: 2026-12-03
      quote: Traits for cryptographic signature algorithms (e.g. ECDSA, Ed25519)
    - url: https://docs.rs/crate/signature/3.0.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Traits for cryptographic signature algorithms (e.g. ECDSA, Ed25519)
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://crates.io/api/v1/crates/signature
      title: crates.io publisher metadata for signature
      published: null
      accessed: 2026-12-03
      quote: Traits for cryptographic signature algorithms (e.g. ECDSA, Ed25519)
    - url: https://docs.rs/crate/signature/3.0.0
      title: Crate publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Traits for cryptographic signature algorithms (e.g. ECDSA, Ed25519)
summary: "Defines signature traits for separately selected implementations."
last_verified: 2026-12-10
confidence: "primary"
---

Defines signature traits for separately selected implementations.
