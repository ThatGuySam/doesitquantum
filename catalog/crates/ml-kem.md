---
schema_version: 1
id: "ml-kem"
name: "ml-kem"
kind: "package"
ecosystem: "crates"
vendor: "RustCrypto"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "0.2.0"
  algorithm: "ML-KEM"
  note: "Use the ML-KEM API explicitly. Version 0.2.0 updates the implementation to final FIPS 203."
  sources:
    - url: "https://raw.githubusercontent.com/RustCrypto/KEMs/master/ml-kem/CHANGELOG.md"
      title: "raw.githubusercontent.com · CHANGELOG.md"
      published: null
      accessed: "2026-12-03"
      quote: "Update to FIPS 203 final"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/ml-kem"
      title: "crates.io publisher metadata for ml-kem"
      published: null
      accessed: "2026-12-03"
      quote: "Pure Rust implementation of the Module-Lattice-Based Key-Encapsulation Mechanism Standard (formerly known as Kyber) as described in FIPS 203"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
