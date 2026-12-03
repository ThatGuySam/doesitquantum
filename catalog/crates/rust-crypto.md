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
  status: "not-pq"
  since_version: null
  algorithm: "Curve25519"
  note: "The rust-crypto 0.2.36 public-key implementation exposes classical Curve25519 and Ed25519 modules. This covers the DaGenix crate."
  sources:
    - url: "https://docs.rs/crate/rust-crypto/0.2.36/source/src/lib.rs"
      title: "rust-crypto 0.2.36 public module list"
      published: null
      accessed: "2026-12-03"
      quote: "pub mod curve25519; pub mod digest; pub mod ed25519;"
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
