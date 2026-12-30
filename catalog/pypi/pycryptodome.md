---
schema_version: 3
description: PyCryptodome is a Python library for cryptographic operations.
description_source: https://pypi.org/pypi/pycryptodome/json
latest_known_version: 4.8.1
latest_known_version_source: https://pypi.org/pypi/pycryptodome/json
latest_known_version_checked: 2026-12-27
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
  requires:
    - api-call
  status: "pq-opt-in"
  since_version: "4.2.0"
  algorithm: "ML-KEM and X-Wing"
  note: "Use the ML-KEM module or a named HPKE suite. Version 4.8.0 adds provisional MLKEM768-P256 and MLKEM1024-P384 suites."
  sources:
    - url: "https://raw.githubusercontent.com/Legrandin/pycryptodome/master/Changelog.rst"
      title: "raw.githubusercontent.com · PyCryptodome changelog"
      published: null
      accessed: "2026-12-03"
      quote: "New module ``Crypto.PublicKey.MLKEM``, for ML-KEM keys (FIPS 203)."
    - url: "https://raw.githubusercontent.com/Legrandin/pycryptodome/v4.8.0/Changelog.rst"
      title: "PyCryptodome 4.8.0 changelog"
      published: "2026-12-13"
      accessed: "2026-12-15"
      quote: "the hybrid KEMs MLKEM768-P256\n  and MLKEM1024-P384 (HPKE KEM IDs 0x0050 and 0x0051), **provisional**"
signatures:
  requires:
    - api-call
  status: "pq-opt-in"
  since_version: "4.1.0"
  algorithm: "ML-DSA and SLH-DSA"
  note: "Use the named signature API. Version 4.6.0 adds SLH-DSA and HashSLH-DSA. Version 4.8.0 adds composite ML-DSA with RSA, ECDSA or EdDSA."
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
    - url: "https://raw.githubusercontent.com/Legrandin/pycryptodome/v4.8.0/Changelog.rst"
      title: "PyCryptodome 4.8.0 changelog"
      published: "2026-12-13"
      accessed: "2026-12-15"
      quote: "Composite ML-DSA signatures (RFC 10073): ML-DSA combined with RSA, ECDSA or EdDSA"
summary: "PyCryptodome 4.8.0 adds composite ML-DSA signatures and two provisional hybrid HPKE suites. Applications select the algorithms."
last_verified: "2026-12-15"
confidence: "primary"
statement_hosts:
  - "github.com/legrandin"
  - "raw.githubusercontent.com/legrandin"
statements:
  - url: "https://raw.githubusercontent.com/Legrandin/pycryptodome/v4.8.0/Changelog.rst"
    title: "PyCryptodome 4.8.0 changelog"
    published: "2026-12-13"
    accessed: "2026-12-15"
    quote: "the hybrid KEMs MLKEM768-P256\n  and MLKEM1024-P384 (HPKE KEM IDs 0x0050 and 0x0051), **provisional**"
    publisher: "PyCryptodome"
    kind: "release-notes"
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
  - url: "https://raw.githubusercontent.com/Legrandin/pycryptodome/v4.8.0/Changelog.rst"
    title: "PyCryptodome 4.8.0 changelog"
    published: "2026-12-13"
    accessed: "2026-12-15"
    quote: "the hybrid KEMs MLKEM768-P256\n  and MLKEM1024-P384 (HPKE KEM IDs 0x0050 and 0x0051), **provisional**"
    id: key-exchange-2
  - url: "https://raw.githubusercontent.com/Legrandin/pycryptodome/v4.8.0/Changelog.rst"
    title: "PyCryptodome 4.8.0 changelog"
    published: "2026-12-13"
    accessed: "2026-12-15"
    quote: "Composite ML-DSA signatures (RFC 10073): ML-DSA combined with RSA, ECDSA or EdDSA"
    id: signatures-3
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: Applications calling the named key exchange or signature APIs.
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
        note: Use the ML-KEM module or a named HPKE suite. Version 4.8.0 adds provisional MLKEM768-P256 and MLKEM1024-P384 suites.
        basis: primary
        since_version: 4.2.0
        algorithm: ML-KEM and X-Wing
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Use the named signature API. Version 4.6.0 adds SLH-DSA and HashSLH-DSA. Version 4.8.0 adds composite ML-DSA with RSA, ECDSA or EdDSA.
        basis: primary
        since_version: 4.1.0
        algorithm: ML-DSA and SLH-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: pypi/pycryptodome-test-vectors
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/pycryptodome/4.8.1/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/pycryptodome/4.8.1/json
    basis: declared
    phase: build
---

PyCryptodome 4.8.0 adds composite ML-DSA signatures and two provisional hybrid HPKE suites. Applications select the algorithms.

## Official statements

- [PyCryptodome 4.8.0 changelog](<https://raw.githubusercontent.com/Legrandin/pycryptodome/v4.8.0/Changelog.rst>) · 2026-12-13
- [PyCryptodome 4.6.0 release notes](<https://github.com/Legrandin/pycryptodome/releases/tag/v4.6.0>) · 2026-11-22
- [PyCryptodome 4.2.0 release notes](<https://github.com/Legrandin/pycryptodome/releases/tag/v4.2.0>) · read 2026-12-03
