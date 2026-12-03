---
schema_version: 1
id: "russh"
name: "russh"
kind: "package"
ecosystem: "crates"
vendor: "Eugeny"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "0.54.6"
  algorithm: "mlkem768x25519-sha256"
  note: "The first supported version lists the hybrid first in its safe default preference order."
  sources:
    - url: "https://docs.rs/crate/russh/0.54.6/source/src/negotiation.rs"
      title: "docs.rs · negotiation.rs"
      published: null
      accessed: "2026-12-03"
      quote: "const SAFE_KEX_ORDER: &[kex::Name] = &[ kex::MLKEM768X25519_SHA256,"
    - url: "https://github.com/Eugeny/russh/releases/tag/v0.54.6"
      title: "Eugeny/russh v0.54.6 release notes"
      published: "2025-11-24"
      accessed: "2026-12-03"
      quote: "Add ML-KEM post-quantum hybrid key exchange support"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The shipped SSH host key preferences list classical algorithms."
  sources:
    - url: "https://docs.rs/crate/russh/0.65.4/source/src/negotiation.rs"
      title: "docs.rs · negotiation.rs"
      published: null
      accessed: "2026-12-03"
      quote: "Algorithm::Ed25519, Algorithm::Ecdsa"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "unverified"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
