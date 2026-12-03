---
schema_version: 1
id: "rust"
name: "Rust"
kind: "runtime"
ecosystem: "runtime"
vendor: "Rust Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "inherits from: rustls >= 0.23.27 with default features or native-tls with its platform backend."
  sources: []
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Inspect Cargo.lock and enabled features to identify which TLS implementation is used."
last_verified: "2026-12-03"
confidence: "unverified"
---

Inspect Cargo.lock and enabled features to identify which TLS implementation is used.
