---
schema_version: 1
id: "hpke"
name: "hpke"
kind: "package"
ecosystem: "crates"
vendor: "rozbb"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "0.14.0"
  algorithm: "ML-KEM and X-Wing"
  note: "Select a compatible HPKE suite. Version 0.15.2 adds a fallible X-Wing variant that rejects non-contributory inputs."
  sources:
    - url: "https://docs.rs/crate/hpke/0.14.0/source/Cargo.toml"
      title: "docs.rs · Cargo.toml"
      published: null
      accessed: "2026-12-03"
      quote: "dep:ml-kem"
    - url: "https://raw.githubusercontent.com/rozbb/rust-hpke/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "Enables the ML-KEM-768+X25519 (aka XWing) hybrid post-quantum KEM"
    - url: "https://docs.rs/crate/hpke/0.15.2/source/CHANGELOG.md"
      title: "HPKE 0.15.2 changelog"
      published: "2026-11-26"
      accessed: "2026-12-03"
      quote: "Added `kem::XWingRejectNonContrib`"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/hpke"
      title: "crates.io publisher metadata for hpke"
      published: null
      accessed: "2026-12-03"
      quote: "An implementation of the HPKE hybrid encryption standard (RFC 9180) in pure Rust"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
