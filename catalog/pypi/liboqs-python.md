---
schema_version: 1
id: "liboqs-python"
name: "liboqs-python"
kind: "package"
ecosystem: "pypi"
vendor: "open-quantum-safe"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-KEM"
  note: "Select an enabled KEM from the loaded liboqs 0.11.0 or later for final ML-KEM."
  sources:
    - url: "https://github.com/open-quantum-safe/liboqs/releases/tag/0.11.0"
      title: "open-quantum-safe/liboqs 0.11.0 release notes"
      published: "2024-09-27"
      accessed: "2026-12-03"
      quote: "This release updates ML-KEM implementations to their"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "Select an enabled algorithm from liboqs 0.12.0 or later for final ML-DSA."
  sources:
    - url: "https://github.com/open-quantum-safe/liboqs/releases/tag/0.12.0"
      title: "open-quantum-safe/liboqs 0.12.0 release notes"
      published: "2024-12-10"
      accessed: "2026-12-03"
      quote: "This release updates the ML-DSA implementation to the"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
