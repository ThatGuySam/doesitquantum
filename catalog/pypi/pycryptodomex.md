---
schema_version: 3
description: Cryptographic library for Python.
description_source: https://pypi.org/pypi/pycryptodomex/json
latest_known_version: 3.24.2
latest_known_version_source: https://pypi.org/pypi/pycryptodomex/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/pycryptodomex
id: "pycryptodomex"
name: "pycryptodomex"
kind: "package"
ecosystem: "pypi"
vendor: "Legrandin"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The Cryptodome-namespace distribution is at 3.24.2. The announcement for ML-KEM is for the separate Crypto-namespace distribution’s 4.2 line."
  sources:
    - url: "https://pypi.org/pypi/pycryptodomex/json"
      title: "PyPI pycryptodomex release metadata"
      published: null
      accessed: "2026-12-03"
      quote: "3.24.2"
    - url: "https://github.com/Legrandin/pycryptodome/releases/tag/v4.2.0"
      title: "PyCryptodome v4.2.0 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "New module Crypto.PublicKey.MLKEM, for ML-KEM keys (FIPS 203)."
signatures:
  status: not-pq
  since_version: null
  algorithm: RSA, ECDSA, Ed25519
  note: The library exposes PKCS#1 RSA, ECDSA and EdDSA signature APIs. Applications select the algorithm and key. Ed25519 refers to its EdDSA instantiation for that curve.
  sources:
    - url: https://pypi.org/pypi/pycryptodomex/json
      title: PyPI pycryptodomex release metadata
      published: null
      accessed: 2026-12-03
      quote: 3.24.2
    - url: https://github.com/Legrandin/pycryptodome/releases/tag/v4.1.0
      title: PyCryptodome v4.1.0 release notes
      published: null
      accessed: 2026-12-03
      quote: New module Crypto.Signature.mldsa, for ML-DSA and HashML-DSA signatures
    - url: https://raw.githubusercontent.com/Legrandin/pycryptodome/master/lib/Crypto/Signature/pkcs1_15.py
      title: PyCryptodome RSA signature API
      published: null
      accessed: 2026-12-10
      quote: A signature object for ``RSASSA-PKCS1-v1_5``.
    - url: https://raw.githubusercontent.com/Legrandin/pycryptodome/master/lib/Crypto/Signature/DSS.py
      title: PyCryptodome ECDSA signature API
      published: null
      accessed: 2026-12-10
      quote: ECDSA
    - url: https://raw.githubusercontent.com/Legrandin/pycryptodome/master/lib/Crypto/Signature/eddsa.py
      title: PyCryptodome Ed25519 signature API
      published: null
      accessed: 2026-12-10
      quote: Ed25519
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://pypi.org/pypi/pycryptodomex/json
    title: PyPI pycryptodomex release metadata
    published: null
    accessed: '2026-12-03'
    quote: 3.24.2
    id: key-exchange-1
  - url: https://github.com/Legrandin/pycryptodome/releases/tag/v4.2.0
    title: PyCryptodome v4.2.0 release notes
    published: null
    accessed: '2026-12-03'
    quote: New module Crypto.PublicKey.MLKEM, for ML-KEM keys (FIPS 203).
    id: key-exchange-2
  - url: https://pypi.org/pypi/pycryptodomex/json
    title: PyPI pycryptodomex release metadata
    published: null
    accessed: '2026-12-03'
    quote: 3.24.2
    id: signatures-1
  - url: https://github.com/Legrandin/pycryptodome/releases/tag/v4.1.0
    title: PyCryptodome v4.1.0 release notes
    published: null
    accessed: '2026-12-03'
    quote: New module Crypto.Signature.mldsa, for ML-DSA and HashML-DSA signatures
    id: signatures-2
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: Review the package’s key exchange and signature paths where it is used.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies: []
---

Review the package’s key exchange and signature paths where it is used.
