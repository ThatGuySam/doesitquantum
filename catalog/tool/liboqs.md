---
schema_version: 1
id: "liboqs"
name: "liboqs"
kind: "software"
ecosystem: "tool"
vendor: "Open Quantum Safe"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "0.11.0 (final ML-KEM)"
  algorithm: "ML-KEM"
  note: "Select the KEM through the API; 0.11.0 updated ML-KEM to FIPS 203 and retained pre-standard Kyber."
  sources:
    - url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs/main/README.md"
      title: "raw.githubusercontent.com/open-quantum-safe/liboqs/main/README.md"
      published: null
      accessed: "2026-12-03"
      quote: "ML-KEM | Standardized by"
    - url: "https://api.github.com/repos/open-quantum-safe/liboqs/releases/tags/0.11.0"
      title: "api.github.com/repos/open-quantum-safe/liboqs/releases/tags/0.11.0"
      published: "2024-09-27"
      accessed: "2026-12-03"
      quote: "This release updates ML-KEM implementations to their [final FIPS 203]"
signatures:
  status: "pq-opt-in"
  since_version: "0.12.0 (final ML-DSA)"
  algorithm: "ML-DSA, SLH-DSA"
  note: "Select the signature through the API; 0.12.0 updated ML-DSA to FIPS 204."
  sources:
    - url: "https://raw.githubusercontent.com/open-quantum-safe/liboqs/main/README.md"
      title: "raw.githubusercontent.com/open-quantum-safe/liboqs/main/README.md"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA | Standardized by"
    - url: "https://api.github.com/repos/open-quantum-safe/liboqs/releases/tags/0.12.0"
      title: "api.github.com/repos/open-quantum-safe/liboqs/releases/tags/0.12.0"
      published: "2024-12-10"
      accessed: "2026-12-03"
      quote: "This release updates the ML-DSA implementation to the [final FIPS 204]"
summary: "Choose the algorithm and check the integration that puts it on the wire."
last_verified: "2026-12-03"
confidence: "primary"
---

Choose the algorithm and check the integration that puts it on the wire.
