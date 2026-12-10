---
schema_version: 3
description: PyCryptodome is a Python library for cryptographic operations.
description_source: https://pypi.org/pypi/pycryptodome/json
latest_known_version: 4.7.0
latest_known_version_source: https://pypi.org/pypi/pycryptodome/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/pycryptodome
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
  algorithm: "ML-DSA and SLH-DSA"
  note: "Use the named signature API. Version 4.6.0 adds SLH-DSA and HashSLH-DSA."
  sources:
    - url: "https://raw.githubusercontent.com/Legrandin/pycryptodome/master/Changelog.rst"
      title: "raw.githubusercontent.com · PyCryptodome changelog"
      published: null
      accessed: "2026-12-03"
      quote: "New module ``Crypto.Signature.mldsa``, for ML-DSA and HashML-DSA signatures (FIPS 204),"
    - url: "https://raw.githubusercontent.com/Legrandin/pycryptodome/master/Changelog.rst"
      title: "PyCryptodome 4.6.0 changelog"
      published: "2026-11-22"
      accessed: "2026-12-03"
      quote: "New module ``Crypto.Signature.slhdsa``, for SLH-DSA and HashSLH-DSA signatures (FIPS 205),"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-07"
confidence: "primary"
statement_hosts:
  - "github.com/legrandin"
  - "raw.githubusercontent.com/legrandin"
statements:
  - url: "https://github.com/Legrandin/pycryptodome/releases/tag/v4.6.0"
    title: "PyCryptodome 4.6.0 release notes"
    published: "2026-11-22"
    accessed: "2026-12-03"
    quote: "New module Crypto.Signature.slhdsa, for SLH-DSA and HashSLH-DSA signatures (FIPS 205)"
    publisher: "PyCryptodome"
    kind: "release-notes"
  - url: "https://github.com/Legrandin/pycryptodome/releases/tag/v4.2.0"
    title: "PyCryptodome 4.2.0 release notes"
    published: null
    accessed: "2026-12-03"
    quote: "New module Crypto.PublicKey.MLKEM, for ML-KEM keys (FIPS 203)."
    publisher: "PyCryptodome"
    kind: "release-notes"
  - url: "https://raw.githubusercontent.com/Legrandin/pycryptodome/master/Changelog.rst"
    title: "PyCryptodome development changelog for HPKE"
    published: null
    accessed: "2026-12-07"
    quote: "the hybrid KEMs MLKEM768-P256 and MLKEM1024-P384 (HPKE KEM IDs 0x0050 and 0x0051), **provisional**"
    publisher: "PyCryptodome"
    kind: "release-notes"
headline_scope: primitive-api
scope_sources:
  - url: https://raw.githubusercontent.com/Legrandin/pycryptodome/master/Changelog.rst
    title: raw.githubusercontent.com · PyCryptodome changelog
    published: null
    accessed: '2026-12-03'
    quote: New module ``Crypto.PublicKey.MLKEM``, for ML-KEM keys (FIPS 203).
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/Legrandin/pycryptodome/master/Changelog.rst
    title: raw.githubusercontent.com · PyCryptodome changelog
    published: null
    accessed: '2026-12-03'
    quote: New module ``Crypto.Signature.mldsa``, for ML-DSA and HashML-DSA signatures (FIPS 204),
    id: signatures-1
  - url: https://raw.githubusercontent.com/Legrandin/pycryptodome/master/Changelog.rst
    title: PyCryptodome 4.6.0 changelog
    published: '2026-11-22'
    accessed: '2026-12-03'
    quote: New module ``Crypto.Signature.slhdsa``, for SLH-DSA and HashSLH-DSA signatures (FIPS 205),
    id: signatures-2
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: Check the recorded algorithm, minimum version and provider for the feature you use.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Use the ML-KEM module or a named HPKE suite.
        basis: primary
        since_version: 4.2.0
        algorithm: ML-KEM and X-Wing
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Use the named signature API. Version 4.6.0 adds SLH-DSA and HashSLH-DSA.
        basis: primary
        since_version: 4.1.0
        algorithm: ML-DSA and SLH-DSA
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: pypi/pycryptodome-test-vectors
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/pycryptodome/4.7.0/json
    basis: declared
  - target: pypi/pytest
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/pycryptodome/4.7.0/json
    basis: declared
---

Check the recorded algorithm, minimum version and provider for the feature you use.

## Official statements

- [PyCryptodome 4.6.0 release notes](<https://github.com/Legrandin/pycryptodome/releases/tag/v4.6.0>) · 2026-11-22
- [PyCryptodome 4.2.0 release notes](<https://github.com/Legrandin/pycryptodome/releases/tag/v4.2.0>) · read 2026-12-03
- [PyCryptodome development changelog for HPKE](<https://raw.githubusercontent.com/Legrandin/pycryptodome/master/Changelog.rst>) · read 2026-12-07
