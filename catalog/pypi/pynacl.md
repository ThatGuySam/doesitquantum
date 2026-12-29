---
schema_version: 3
description: Python binding to the Networking and Cryptography (NaCl) library.
description_source: https://pypi.org/pypi/pynacl/json
latest_known_version: 1.6.2
latest_known_version_source: https://pypi.org/pypi/pynacl/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: pypi/pynacl
id: "pynacl"
name: "pynacl"
kind: "package"
ecosystem: "pypi"
vendor: "pyca"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The public-key encryption API uses a Curve25519 box."
  sources:
    - url: "https://pynacl.readthedocs.io/en/latest/public/"
      title: "pynacl.readthedocs.io · public"
      published: null
      accessed: "2026-12-03"
      quote: "Curve25519"
    - url: "https://raw.githubusercontent.com/pyca/pynacl/1.6.2/src/nacl/public.py"
      title: "PyNaCl 1.6.2 Box shared key"
      published: null
      accessed: "2026-12-16"
      quote: "Returns the Curve25519 shared secret"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The signing API implements Ed25519."
  sources:
    - url: "https://pynacl.readthedocs.io/en/latest/signing/"
      title: "pynacl.readthedocs.io · signing"
      published: null
      accessed: "2026-12-03"
      quote: "Ed25519"
    - url: "https://raw.githubusercontent.com/pyca/pynacl/1.6.2/src/nacl/signing.py"
      title: "PyNaCl 1.6.2 SigningKey"
      published: null
      accessed: "2026-12-16"
      quote: "Private key for producing digital signatures using the Ed25519 algorithm."
summary: "PyNaCl 1.6.2 uses Curve25519 for the Box shared secret and Ed25519 for signatures."
last_verified: "2026-12-16"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://pynacl.readthedocs.io/en/latest/public/
    title: pynacl.readthedocs.io · public
    published: null
    accessed: '2026-12-03'
    quote: Curve25519
    id: key-exchange-1
  - url: https://pynacl.readthedocs.io/en/latest/signing/
    title: pynacl.readthedocs.io · signing
    published: null
    accessed: '2026-12-03'
    quote: Ed25519
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: PyNaCl 1.6.2 uses Curve25519 for the Box shared secret and Ed25519 for signatures.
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
        note: The public-key encryption API uses a Curve25519 box.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The signing API implements Ed25519.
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
  - target: pypi/cffi
    constraint: '>=1.4.1; platform_python_implementation != "PyPy" and python_version < "3.9"'
    usage: possible
    source: https://pypi.org/pypi/pynacl/1.6.2/json
    basis: declared
  - target: pypi/cffi
    constraint: '>=2.0.0; platform_python_implementation != "PyPy" and python_version >= "3.9"'
    usage: possible
    source: https://pypi.org/pypi/pynacl/1.6.2/json
    basis: declared
  - target: pypi/hypothesis
    constraint: '>=3.27.0; extra == "tests"'
    usage: possible
    source: https://pypi.org/pypi/pynacl/1.6.2/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: '>=7.4.0; extra == "tests"'
    usage: possible
    source: https://pypi.org/pypi/pynacl/1.6.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-cov
    constraint: '>=2.10.1; extra == "tests"'
    usage: possible
    source: https://pypi.org/pypi/pynacl/1.6.2/json
    basis: declared
    phase: build
  - target: pypi/pytest-xdist
    constraint: '>=3.5.0; extra == "tests"'
    usage: possible
    source: https://pypi.org/pypi/pynacl/1.6.2/json
    basis: declared
    phase: build
  - target: pypi/sphinx
    constraint: <7; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/pynacl/1.6.2/json
    basis: declared
    phase: build
  - target: pypi/sphinx-rtd-theme
    constraint: ; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/pynacl/1.6.2/json
    basis: declared
    phase: build
---

PyNaCl 1.6.2 uses Curve25519 for the Box shared secret and Ed25519 for signatures.
