---
schema_version: 1
id: "ml-dsa"
name: "ml-dsa"
kind: "package"
ecosystem: "crates"
vendor: "RustCrypto"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/ml-dsa"
      title: "crates.io publisher metadata for ml-dsa"
      published: null
      accessed: "2026-12-03"
      quote: "Pure Rust implementation of ML-DSA (formerly known as CRYSTALS-Dilithium) as described in FIPS-204 (final)"
signatures:
  status: "pq-opt-in"
  since_version: "0.0.4"
  algorithm: "ML-DSA"
  note: "Select an ML-DSA parameter set with the library API."
  sources:
    - url: "https://docs.rs/ml-dsa/0.0.4/ml_dsa/"
      title: "docs.rs · ml_dsa"
      published: null
      accessed: "2026-12-03"
      quote: "use ml_dsa::{MlDsa65, KeyGen, signature::{Keypair, Signer, Verifier}};"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
