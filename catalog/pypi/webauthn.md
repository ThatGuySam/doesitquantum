---
schema_version: 1
id: "webauthn"
name: "webauthn"
kind: "package"
ecosystem: "pypi"
vendor: "duo-labs"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/webauthn/json"
      title: "PyPI publisher metadata for webauthn"
      published: null
      accessed: "2026-12-03"
      quote: "Pythonic WebAuthn"
signatures:
  status: "pq-opt-in"
  since_version: "3.0.0"
  algorithm: "ML-DSA-44, ML-DSA-65, ML-DSA-87"
  note: "Register and verify using configured ML-DSA algorithms, a compatible backend and a supporting authenticator. The release supports credential verification, with classical defaults for registration."
  sources:
    - url: "https://duo-labs.github.io/py_webauthn/advanced_use_cases.html#pqc-algorithm-support"
      title: "py_webauthn: PQC Algorithm Support"
      published: null
      accessed: "2026-12-03"
      quote: "py_webauthn v3.0.0+ supports use of ML-DSA-44, ML-DSA-65, and ML-DSA-87 post-quantum cryptography algorithms."
    - url: "https://github.com/duo-labs/py_webauthn/releases/tag/v3.0.0"
      title: "py_webauthn 3.0.0 release notes"
      published: "2026-06-29"
      accessed: "2026-12-03"
      quote: "now support use of PQC ML-DSA-44, ML-DSA-65, and ML-DSA-87 algorithms for credential public key signature verification"
summary: "Check WebAuthn credential and attestation signatures where this dependency is used."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "github.com/duo-labs"
statements:
  - url: "https://github.com/duo-labs/py_webauthn/releases/tag/v3.0.0"
    title: "py_webauthn 3.0.0 release notes"
    published: "2026-06-29"
    accessed: "2026-12-03"
    quote: "now support use of PQC ML-DSA-44, ML-DSA-65, and ML-DSA-87 algorithms for credential public key signature verification"
    publisher: "Duo Labs"
    kind: "release-notes"
---

Check WebAuthn credential and attestation signatures where this dependency is used.

## Official statements

- [py&#95;webauthn 3.0.0 release notes](<https://github.com/duo-labs/py_webauthn/releases/tag/v3.0.0>) · 2026-06-29
