---
schema_version: 3
description: ECDSA cryptographic signature library (pure python).
description_source: https://pypi.org/pypi/ecdsa/json
latest_known_version: 0.19.2
latest_known_version_source: https://pypi.org/pypi/ecdsa/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/ecdsa
id: "ecdsa"
name: ecdsa (Python package)
kind: "package"
ecosystem: "pypi"
vendor: "tlsfuzzer"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The supported ECDSA, EdDSA and ECDH operations use classical elliptic curves."
  sources:
    - url: "https://raw.githubusercontent.com/tlsfuzzer/python-ecdsa/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "ECDSA"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The supported ECDSA, EdDSA and ECDH operations use classical elliptic curves."
  sources:
    - url: "https://raw.githubusercontent.com/tlsfuzzer/python-ecdsa/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "ECDSA"
summary: "The Python ecdsa package uses classical elliptic curves for ECDH key agreement and ECDSA or EdDSA signatures."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://raw.githubusercontent.com/tlsfuzzer/python-ecdsa/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: ECDSA
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/tlsfuzzer/python-ecdsa/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: ECDSA
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: The application calls the ecdsa package for ECDH, ECDSA or EdDSA operations.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The supported ECDSA, EdDSA and ECDH operations use classical elliptic curves.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The supported ECDSA, EdDSA and ECDH operations use classical elliptic curves.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: pypi/gmpy
    constraint: ; extra == "gmpy"
    usage: possible
    source: https://pypi.org/pypi/ecdsa/0.19.2/json
    basis: declared
  - target: pypi/gmpy2
    constraint: ; extra == "gmpy2"
    usage: possible
    source: https://pypi.org/pypi/ecdsa/0.19.2/json
    basis: declared
  - target: pypi/six
    constraint: ">=1.9.0"
    usage: runtime
    source: https://pypi.org/pypi/ecdsa/0.19.2/json
    basis: declared
---

The Python ecdsa package uses classical elliptic curves for ECDH key agreement and ECDSA or EdDSA signatures.
