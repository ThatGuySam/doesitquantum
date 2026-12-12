---
schema_version: 3
description: Cryptographic library for Python.
description_source: https://pypi.org/pypi/pycryptodomex/json
latest_known_version: 3.24.2
latest_known_version_source: https://pypi.org/pypi/pycryptodomex/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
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
  status: not-pq
  since_version: null
  algorithm: ECDH and classical HPKE
  note: The Cryptodome 3.24.2 source distribution exposes classical elliptic-curve DH and HPKE with NIST curves, X25519 or X448. The separate Crypto-namespace PyCryptodome 4.x series does not establish support in this distribution.
  sources:
    - id: search-key-exchange-1
      url: https://raw.githubusercontent.com/Legrandin/pycryptodome/v3.24.0/lib/Crypto/Protocol/HPKE.py
      title: PyCryptodome 3.24.0 tagged HPKE API, unchanged in pycryptodomex 3.24.2
      published: null
      accessed: 2026-12-11
      quote: "It must be on one of the following curves: ``NIST P-256``, ``NIST P-384``, ``NIST P-521``, ``X25519`` or ``X448``."
    - id: search-key-exchange-2
      url: https://files.pythonhosted.org/packages/f3/c2/f5855412372e47d635599a97c00cfcf9fc40accac9436a11bf9ded19f859/pycryptodomex-3.24.2.tar.gz
      title: pycryptodomex 3.24.2 source distribution, Changelog.rst
      published: null
      accessed: 2026-12-11
      quote: This release is only for ``pycryptodomex``.
    - id: search-key-exchange-3
      url: https://raw.githubusercontent.com/Legrandin/pycryptodome/v3.24.0/lib/Crypto/Protocol/DH.py
      title: PyCryptodome 3.24.0 DH primitive
      published: null
      accessed: 2026-12-11
      quote: Perform a Diffie-Hellman key agreement.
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
summary: PyCryptodomex 3.24.2 uses classical elliptic-curve key agreement and HPKE. Its documented RSA, ECDSA and EdDSA signatures are classical too.
last_verified: 2026-12-11
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://pypi.org/pypi/pycryptodomex/json
    title: PyPI pycryptodomex release metadata
    published: null
    accessed: 2026-12-03
    quote: 3.24.2
    id: key-exchange-1
  - url: https://pypi.org/pypi/pycryptodomex/json
    title: PyPI pycryptodomex release metadata
    published: null
    accessed: 2026-12-03
    quote: 3.24.2
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: PyCryptodomex 3.24.2 uses classical elliptic-curve key agreement and HPKE. Its documented RSA, ECDSA and EdDSA signatures are classical too.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
          - search-key-exchange-3
        note: The Cryptodome 3.24.2 source distribution exposes classical elliptic-curve DH and HPKE with NIST curves, X25519 or X448. The separate Crypto-namespace PyCryptodome 4.x series does not establish support in this distribution.
        status: not-pq
        basis: primary
        algorithm: ECDH and classical HPKE
        since_version: null
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies: []
---

PyCryptodomex 3.24.2 uses classical elliptic-curve key agreement and HPKE. Its documented RSA, ECDSA and EdDSA signatures are classical too.
