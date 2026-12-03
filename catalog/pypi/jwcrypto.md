---
schema_version: 1
id: "jwcrypto"
name: "jwcrypto"
kind: "package"
ecosystem: "pypi"
vendor: "latchset"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The shipped JWE key management registry contains RSA, ECDH and symmetric options."
  sources:
    - url: "https://raw.githubusercontent.com/latchset/jwcrypto/v1.6.3/jwcrypto/jwa.py"
      title: "raw.githubusercontent.com · jwa.py"
      published: null
      accessed: "2026-12-03"
      quote: "'ECDH-ES': _EcdhEs,"
signatures:
  status: "pq-opt-in"
  since_version: "1.5.9"
  algorithm: "ML-DSA"
  note: "Select an ML-DSA JWS algorithm. From 1.6.2, ML-DSA is exposed only when the installed cryptography backend provides it."
  sources:
    - url: "https://github.com/latchset/jwcrypto/releases/tag/v1.5.9"
      title: "latchset/jwcrypto v1.5.9 release notes"
      published: "2026-08-26"
      accessed: "2026-12-03"
      quote: "Add ML-DSA post-quantum signature support (RFC 9964)"
    - url: "https://github.com/latchset/jwcrypto/releases/tag/v1.6.2"
      title: "jwcrypto 1.6.2 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "Make ML-DSA optional"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
