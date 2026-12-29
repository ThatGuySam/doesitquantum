---
schema_version: 3
description: A Python implementation of HPKE.
description_source: https://pypi.org/pypi/pyhpke/json
latest_known_version: 0.6.5
latest_known_version_source: https://pypi.org/pypi/pyhpke/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/pyhpke
id: "pyhpke"
name: "pyhpke"
kind: "package"
ecosystem: "pypi"
vendor: "dajiaji"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: "DHKEM over P-256, P-384, P-521, X25519 or X448"
  note: "The PyHPKE 0.6.5 built-in KEM registry contains classical DHKEM schemes."
  sources:
    - url: "https://raw.githubusercontent.com/dajiaji/pyhpke/v0.6.5/src/pyhpke/consts.py"
      title: "PyHPKE 0.6.5 KEM registry"
      published: null
      accessed: "2026-12-03"
      quote: "class KEMId(enum.Enum): DHKEM_P256_HKDF_SHA256 = 0x0010 DHKEM_P384_HKDF_SHA384 = 0x0011 DHKEM_P521_HKDF_SHA512 = 0x0012 DHKEM_X25519_HKDF_SHA256 = 0x0020 DHKEM_X448_HKDF_SHA512 = 0x0021"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://pypi.org/pypi/pyhpke/json"
      title: "PyPI publisher metadata for pyhpke"
      published: null
      accessed: "2026-12-03"
      quote: "A Python implementation of HPKE."
summary: "PyHPKE 0.6.5 lists classical Diffie–Hellman schemes in its built-in key encapsulation registry."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: kem
scope_sources:
  - url: https://raw.githubusercontent.com/dajiaji/pyhpke/v0.6.5/src/pyhpke/consts.py
    title: PyHPKE 0.6.5 KEM registry
    published: null
    accessed: '2026-12-03'
    quote: 'class KEMId(enum.Enum): DHKEM_P256_HKDF_SHA256 = 0x0010 DHKEM_P384_HKDF_SHA384 = 0x0011 DHKEM_P521_HKDF_SHA512 = 0x0012 DHKEM_X25519_HKDF_SHA256 = 0x0020 DHKEM_X448_HKDF_SHA512 = 0x0021'
    id: key-exchange-1
  - url: https://pypi.org/pypi/pyhpke/json
    title: PyPI publisher metadata for pyhpke
    published: null
    accessed: '2026-12-03'
    quote: A Python implementation of HPKE.
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/pyhpke/0.6.5/json
    title: pyhpke 0.6.5 registry dependency declaration
    quote: cryptography<52,>=42.0.1
    published: null
    accessed: '2026-12-03'
scopes:
  - id: kem
    label: HPKE KEM selection
    operation: kem
    plane: data
    applies_when: The application selects one of PyHPKE 0.6.5’s built-in HPKE key encapsulation mechanisms.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The PyHPKE 0.6.5 built-in KEM registry contains classical DHKEM schemes.
        basis: primary
        since_version: null
        algorithm: DHKEM over P-256, P-384, P-521, X25519 or X448
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-applicable
        note: The HPKE key encapsulation step does not sign messages.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: local
        capability: key_exchange
        group: cryptography
        target: pypi/cryptography
        version_constraint: cryptography<52,>=42.0.1
        applies_when: PyHPKE uses the cryptography package for the selected Diffie–Hellman operation.
        feature: Cryptographic implementation used by the HPKE binding
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.6.5 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/cryptography
    constraint: <52,>=42.0.1
    usage: runtime
    source: https://pypi.org/pypi/pyhpke/0.6.5/json
    basis: declared
---

PyHPKE 0.6.5 lists classical Diffie–Hellman schemes in its built-in key encapsulation registry.
