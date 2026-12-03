---
schema_version: 1
id: "pycryptodome"
name: "pycryptodome"
kind: "package"
ecosystem: "pypi"
vendor: "Legrandin"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: "4.2.0"
  algorithm: "ML-KEM and X-Wing"
  note: "Use the ML-KEM module or a named HPKE suite."
  sources:
    - url: "https://raw.githubusercontent.com/Legrandin/pycryptodome/master/Changelog.rst"
      title: "raw.githubusercontent.com · PyCryptodome changelog"
      published: null
      accessed: "2026-12-03"
      quote: "New module ``Crypto.PublicKey.MLKEM``, for ML-KEM keys (FIPS 203)."
signatures:
  status: "pq-opt-in"
  since_version: "4.1.0"
  algorithm: "ML-DSA"
  note: "Use the named signature API. SLH-DSA is added in 4.6.0."
  sources:
    - url: "https://raw.githubusercontent.com/Legrandin/pycryptodome/master/Changelog.rst"
      title: "raw.githubusercontent.com · PyCryptodome changelog"
      published: null
      accessed: "2026-12-03"
      quote: "New module ``Crypto.Signature.mldsa``, for ML-DSA and HashML-DSA signatures (FIPS 204),"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
