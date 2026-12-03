---
schema_version: 1
id: "rust-crypto"
name: "rust-crypto"
kind: "package"
ecosystem: "crates"
vendor: "DaGenix"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Check Classical public-key agreement."
  sources:
    - url: "https://crates.io/api/v1/crates/rust-crypto"
      title: "crates.io publisher metadata for rust-crypto"
      published: null
      accessed: "2026-12-03"
      quote: "A (mostly) pure-Rust implementation of various common cryptographic algorithms."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The crate exposes Ed25519 signatures."
  sources:
    - url: "https://raw.githubusercontent.com/DaGenix/rust-crypto/master/src/lib.rs"
      title: "raw.githubusercontent.com · lib.rs"
      published: null
      accessed: "2026-12-03"
      quote: "pub mod ed25519;"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Review the package’s key exchange and signature paths where it is used.
