---
schema_version: 3
description: Pure-Python RSA implementation.
description_source: https://pypi.org/pypi/rsa/json
latest_known_version: 4.9.1
latest_known_version_source: https://pypi.org/pypi/rsa/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/rsa
id: "rsa"
name: rsa (Python package)
kind: "package"
ecosystem: "pypi"
vendor: "sybrenstuvel"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The package implements RSA cryptography."
  sources:
    - url: "https://raw.githubusercontent.com/sybrenstuvel/python-rsa/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "pure-Python RSA implementation"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The package implements RSA cryptography."
  sources:
    - url: "https://raw.githubusercontent.com/sybrenstuvel/python-rsa/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "pure-Python RSA implementation"
summary: "The Python rsa package implements classical RSA public-key operations."
last_verified: "2026-12-07"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://raw.githubusercontent.com/sybrenstuvel/python-rsa/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: pure-Python RSA implementation
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/sybrenstuvel/python-rsa/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: pure-Python RSA implementation
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: The application uses the pure Python rsa package for encryption or signatures.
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
        note: The package implements RSA cryptography.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The package implements RSA cryptography.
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
  - target: pypi/pyasn1
    constraint: ">=0.1.3"
    usage: runtime
    source: https://pypi.org/pypi/rsa/4.9.1/json
    basis: declared
---

The Python rsa package implements classical RSA public-key operations.
