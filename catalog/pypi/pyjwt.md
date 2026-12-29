---
schema_version: 3
description: JSON Web Token implementation in Python.
description_source: https://pypi.org/pypi/pyjwt/json
latest_known_version: 2.15.1
latest_known_version_source: https://pypi.org/pypi/pyjwt/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/pyjwt
dependencies:
  - target: pypi/cryptography
    constraint: '>=3.4.0; extra == "crypto"'
    usage: possible
    source: https://pypi.org/pypi/pyjwt/2.15.1/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4.0; python_version < "3.11"'
    usage: possible
    source: https://pypi.org/pypi/pyjwt/2.15.1/json
    basis: declared
id: "pyjwt"
name: "pyjwt"
kind: "package"
ecosystem: "pypi"
vendor: "jpadilla"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/pyjwt/json"
      title: "PyPI publisher metadata for pyjwt"
      published: null
      accessed: "2026-12-03"
      quote: "JSON Web Token implementation in Python"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The released signature list contains classical and symmetric algorithms."
  sources:
    - url: "https://pyjwt.readthedocs.io/en/stable/algorithms.html"
      title: "pyjwt.readthedocs.io · Digital Signature Algorithms"
      published: null
      accessed: "2026-12-03"
      quote: "This library currently supports:"
    - url: "https://github.com/jpadilla/pyjwt/pull/1256"
      title: "Open upstream tracker"
      published: "2026-11-20"
      accessed: "2026-12-03"
      quote: "Add support for ML-DSA"
    - url: "https://raw.githubusercontent.com/jpadilla/pyjwt/2.15.1/jwt/algorithms.py"
      title: "PyJWT 2.15.1 signature implementations"
      published: null
      accessed: "2026-12-16"
      quote: "Performs signing and verification operations using EdDSA"
summary: PyJWT 2.15.1's documented JWT algorithms use classical public-key signatures or HMAC. Released ML-DSA support is unverified. Check the allowed token algorithms. PyJWT signs and verifies tokens. It does not perform key exchange.
last_verified: "2026-12-16"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://pypi.org/pypi/pyjwt/json
    title: PyPI publisher metadata for pyjwt
    published: null
    accessed: '2026-12-03'
    quote: JSON Web Token implementation in Python
    id: key-exchange-1
  - url: https://pyjwt.readthedocs.io/en/stable/algorithms.html
    title: pyjwt.readthedocs.io · Digital Signature Algorithms
    published: null
    accessed: '2026-12-03'
    quote: 'This library currently supports:'
    id: signatures-1
  - url: https://github.com/jpadilla/pyjwt/pull/1256
    title: Open upstream tracker
    published: '2026-11-20'
    accessed: '2026-12-03'
    quote: Add support for ML-DSA
    id: signatures-2
  - id: registry-1
    url: https://pypi.org/pypi/pyjwt/2.15.1/json
    title: pyjwt 2.15.1 registry dependency declaration
    quote: cryptography>=3.4.0
    published: null
    accessed: '2026-12-03'
scopes:
  - id: token-signing
    label: JWT signing and verification
    operation: token-signing
    plane: data
    applies_when: Check JWS signing and verification where this dependency is used.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
      - registry-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: The released signature list contains classical and symmetric algorithms.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: signatures
        group: cryptography
        target: pypi/cryptography
        version_constraint: cryptography>=3.4.0; extra == "crypto"
        applies_when: Check JWS signing and verification where this dependency is used.
        feature: Optional asymmetric JWT signing provider
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 2.15.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

PyJWT 2.15.1's documented JWT algorithms use classical public-key signatures or HMAC. Released ML-DSA support is unverified. Check the allowed token algorithms. PyJWT signs and verifies tokens. It does not perform key exchange.

The [2.15.1 implementation](https://raw.githubusercontent.com/jpadilla/pyjwt/2.15.1/jwt/algorithms.py) includes EdDSA for signing and verification. The [ML-DSA proposal](https://github.com/jpadilla/pyjwt/pull/1256) was still open on 2026-12-16.
