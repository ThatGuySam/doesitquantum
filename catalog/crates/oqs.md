---
schema_version: 1
id: "oqs"
name: "oqs"
kind: "package"
ecosystem: "crates"
vendor: "open-quantum-safe"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "0.10.0"
  algorithm: "ML-KEM"
  note: "Choose an ML-KEM mechanism supported by the liboqs build."
  sources:
    - url: "https://github.com/open-quantum-safe/liboqs-rust/releases/tag/v0.10.0"
      title: "open-quantum-safe/liboqs-rust v0.10.0 release notes"
      published: "2024-12-17"
      accessed: "2026-12-03"
      quote: "New algorithms: ML-KEM (FIPS 203), ML-DSA (FIPS 204)"
signatures:
  status: "pq-opt-in"
  since_version: "0.10.0"
  algorithm: "ML-DSA"
  note: "Choose an ML-DSA mechanism supported by the liboqs build."
  sources:
    - url: "https://github.com/open-quantum-safe/liboqs-rust/releases/tag/v0.10.0"
      title: "open-quantum-safe/liboqs-rust v0.10.0 release notes"
      published: "2024-12-17"
      accessed: "2026-12-03"
      quote: "New algorithms: ML-KEM (FIPS 203), ML-DSA (FIPS 204)"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
