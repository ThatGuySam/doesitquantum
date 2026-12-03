---
schema_version: 1
id: "pqcrypto"
name: "pqcrypto"
kind: "package"
ecosystem: "pypi"
vendor: "backbone-hq"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "0.3.0"
  algorithm: "ML-KEM"
  note: "Use an ML-KEM module explicitly."
  sources:
    - url: "https://pypi.org/pypi/pqcrypto/0.3.0/json"
      title: "pypi.org · json"
      published: null
      accessed: "2026-12-03"
      quote: "- ml_kem_768"
signatures:
  status: "pq-opt-in"
  since_version: "0.3.0"
  algorithm: "ML-DSA"
  note: "Use an ML-DSA module explicitly."
  sources:
    - url: "https://pypi.org/pypi/pqcrypto/0.3.0/json"
      title: "pypi.org · json"
      published: null
      accessed: "2026-12-03"
      quote: "- ml_dsa_65"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
