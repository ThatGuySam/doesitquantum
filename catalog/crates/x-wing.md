---
schema_version: 1
id: "x-wing"
name: "x-wing"
kind: "package"
ecosystem: "crates"
vendor: "RustCrypto"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "0.1.0"
  algorithm: "X-Wing"
  note: "Select X-Wing for encapsulation. Version 0.1.1 adds a fallible decapsulation API for rejecting non-contributory inputs."
  sources:
    - url: "https://docs.rs/x-wing/0.1.0/x_wing/"
      title: "docs.rs · x_wing"
      published: null
      accessed: "2026-12-03"
      quote: "ML-KEM-768"
    - url: "https://docs.rs/crate/x-wing/0.1.1/source/CHANGELOG.md"
      title: "X-Wing 0.1.1 changelog"
      published: "2026-10-01"
      accessed: "2026-12-03"
      quote: "Fallible `DecapsulationKeyRejectNonContrib` and `DecapsulationError`"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/x-wing"
      title: "crates.io publisher metadata for x-wing"
      published: null
      accessed: "2026-12-03"
      quote: "Pure Rust implementation of the X-Wing Key Encapsulation Mechanism (draft 06)"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
