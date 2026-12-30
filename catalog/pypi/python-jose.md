---
schema_version: 3
description: JOSE implementation in Python.
description_source: https://pypi.org/pypi/python-jose/json
latest_known_version: 3.5.0
latest_known_version_source: https://pypi.org/pypi/python-jose/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/python-jose
id: "python-jose"
name: "python-jose"
kind: "package"
ecosystem: "pypi"
vendor: "mpdavis"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The JWE key management algorithm list is classical or symmetric."
  sources:
    - url: "https://raw.githubusercontent.com/mpdavis/python-jose/master/jose/constants.py"
      title: "raw.githubusercontent.com · constants.py"
      published: null
      accessed: "2026-12-03"
      quote: "RSA_OAEP"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The JWS signature algorithm list is classical or symmetric."
  sources:
    - url: "https://raw.githubusercontent.com/mpdavis/python-jose/master/jose/constants.py"
      title: "raw.githubusercontent.com · constants.py"
      published: null
      accessed: "2026-12-03"
      quote: "ES256 = \"ES256\""
summary: "The python-jose algorithm lists include RSA-OAEP for JWE key management and ES256 for JWS signatures."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://raw.githubusercontent.com/mpdavis/python-jose/master/jose/constants.py
    title: raw.githubusercontent.com · constants.py
    published: null
    accessed: '2026-12-03'
    quote: RSA_OAEP
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/mpdavis/python-jose/master/jose/constants.py
    title: raw.githubusercontent.com · constants.py
    published: null
    accessed: '2026-12-03'
    quote: ES256 = "ES256"
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/python-jose/3.5.0/json
    title: python-jose 3.5.0 registry dependency declaration
    quote: cryptography>=3.4.0
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://pypi.org/pypi/python-jose/3.5.0/json
    title: python-jose 3.5.0 registry dependency declaration
    quote: pycryptodome<4.0.0,>=3.3.1
    published: null
    accessed: '2026-12-03'
  - id: registry-3
    url: https://pypi.org/pypi/python-jose/3.5.0/json
    title: python-jose 3.5.0 registry dependency declaration
    quote: ecdsa!=0.15
    published: null
    accessed: '2026-12-03'
  - id: registry-4
    url: https://pypi.org/pypi/python-jose/3.5.0/json
    title: python-jose 3.5.0 registry dependency declaration
    quote: rsa!=4.1.1,!=4.4,<5.0,>=4.0
    published: null
    accessed: '2026-12-03'
scopes:
  - id: file-encryption
    label: Python JOSE cryptographic operations
    operation: file-encryption
    plane: at-rest
    applies_when: The application uses python-jose for JWE encryption or JWS signatures.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
      - registry-2
      - registry-3
      - registry-4
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The JWE key management algorithm list is classical or symmetric.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The JWS signature algorithm list is classical or symmetric.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: key_exchange
        group: jose-backend
        target: pypi/cryptography
        version_constraint: cryptography>=3.4.0; extra == "cryptography"
        applies_when: The application selects the optional cryptography backend for JWE key management.
        feature: Optional JOSE cryptography backend
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 3.5.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: local
        capability: key_exchange
        group: jose-backend
        target: pypi/pycryptodome
        version_constraint: pycryptodome<4.0.0,>=3.3.1; extra == "pycryptodome"
        applies_when: The application selects the optional PyCryptodome backend for JWE key management.
        feature: Optional JOSE PyCryptodome backend
        source_refs:
          - registry-2
        selection: eligible
        evaluation:
          status: unresolved
          note: The 3.5.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-3
        role: local
        capability: signatures
        group: ecdsa
        target: pypi/ecdsa
        version_constraint: ecdsa!=0.15
        applies_when: The native python-jose backend uses the ecdsa package for ECDSA signatures.
        feature: ECDSA for the native JOSE backend
        source_refs:
          - registry-3
        selection: selected
        evaluation:
          status: unresolved
          note: The 3.5.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-4
        role: local
        capability: signatures
        group: rsa
        target: pypi/rsa
        version_constraint: rsa!=4.1.1,!=4.4,<5.0,>=4.0
        applies_when: The native python-jose backend uses the rsa package for RSA signatures.
        feature: RSA for the native JOSE backend
        source_refs:
          - registry-4
        selection: selected
        evaluation:
          status: unresolved
          note: The 3.5.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/cryptography
    constraint: '>=3.4.0; extra == "cryptography"'
    usage: possible
    source: https://pypi.org/pypi/python-jose/3.5.0/json
    basis: declared
  - target: pypi/ecdsa
    constraint: "!=0.15"
    usage: runtime
    source: https://pypi.org/pypi/python-jose/3.5.0/json
    basis: declared
  - target: pypi/pyasn1
    constraint: ">=0.5.0"
    usage: runtime
    source: https://pypi.org/pypi/python-jose/3.5.0/json
    basis: declared
  - target: pypi/pycrypto
    constraint: <2.7.0,>=2.6.0; extra == "pycrypto"
    usage: possible
    source: https://pypi.org/pypi/python-jose/3.5.0/json
    basis: declared
  - target: pypi/pycryptodome
    constraint: <4.0.0,>=3.3.1; extra == "pycryptodome"
    usage: possible
    source: https://pypi.org/pypi/python-jose/3.5.0/json
    basis: declared
  - target: pypi/pytest
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/python-jose/3.5.0/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/python-jose/3.5.0/json
    basis: declared
    phase: build
  - target: pypi/rsa
    constraint: "!=4.1.1,!=4.4,<5.0,>=4.0"
    usage: runtime
    source: https://pypi.org/pypi/python-jose/3.5.0/json
    basis: declared
---

The python-jose algorithm lists include RSA-OAEP for JWE key management and ES256 for JWS signatures.
