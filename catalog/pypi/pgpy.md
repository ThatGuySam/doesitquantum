---
schema_version: 3
description: Pretty Good Privacy for Python.
description_source: https://pypi.org/pypi/pgpy/json
latest_known_version: 0.6.0
latest_known_version_source: https://pypi.org/pypi/pgpy/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/pgpy
id: "pgpy"
name: "pgpy"
kind: "package"
ecosystem: "pypi"
vendor: "SecurityInnovation"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The OpenPGP public-key enum lists RSA and classical elliptic curves."
  sources:
    - url: "https://raw.githubusercontent.com/SecurityInnovation/PGPy/master/pgpy/constants.py"
      title: "raw.githubusercontent.com · constants.py"
      published: null
      accessed: "2026-12-03"
      quote: "RSAEncryptOrSign"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The OpenPGP public-key enum lists classical signatures."
  sources:
    - url: "https://raw.githubusercontent.com/SecurityInnovation/PGPy/master/pgpy/constants.py"
      title: "raw.githubusercontent.com · constants.py"
      published: null
      accessed: "2026-12-03"
      quote: "EdDSA"
summary: "PGPy lists RSA and classical elliptic curves for OpenPGP encryption and supports classical signatures such as EdDSA."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://raw.githubusercontent.com/SecurityInnovation/PGPy/master/pgpy/constants.py
    title: raw.githubusercontent.com · constants.py
    published: null
    accessed: '2026-12-03'
    quote: RSAEncryptOrSign
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/SecurityInnovation/PGPy/master/pgpy/constants.py
    title: raw.githubusercontent.com · constants.py
    published: null
    accessed: '2026-12-03'
    quote: EdDSA
    id: signatures-1
scopes:
  - id: file-encryption
    label: OpenPGP message encryption and signing
    operation: file-encryption
    plane: at-rest
    applies_when: The application encrypts or signs an OpenPGP message with PGPy.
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
        note: The OpenPGP public-key enum lists RSA and classical elliptic curves.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The OpenPGP public-key enum lists classical signatures.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies: []
---

PGPy lists RSA and classical elliptic curves for OpenPGP encryption and supports classical signatures such as EdDSA.
