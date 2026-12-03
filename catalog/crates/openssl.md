---
schema_version: 1
id: "openssl"
name: "openssl"
kind: "package"
ecosystem: "crates"
vendor: "rust-openssl"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "The Rust TLS binding can inherit the OpenSSL 3.5 default. The first crate version was not established."
  sources:
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md"
      title: "raw.githubusercontent.com · NEWS.md"
      published: null
      accessed: "2026-12-03"
      quote: "The default TLS keyshares have been changed to offer X25519MLKEM768"
    - url: "https://github.com/rust-openssl/rust-openssl/pull/2532"
      title: "Open upstream tracker"
      published: "2025-12-03"
      accessed: "2026-12-03"
      quote: "Add bindings for ML-KEM"
signatures:
  status: "pq-opt-in"
  since_version: "0.10.79"
  algorithm: "ML-DSA"
  note: "This release documents named ML-DSA key import and signing context support with OpenSSL 3.5 or later."
  sources:
    - url: "https://raw.githubusercontent.com/sfackler/rust-openssl/master/openssl/CHANGELOG.md"
      title: "raw.githubusercontent.com · CHANGELOG.md"
      published: null
      accessed: "2026-12-03"
      quote: "which binds a context string to an ML-DSA signing or verification operation."
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
