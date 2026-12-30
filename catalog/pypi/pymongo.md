---
schema_version: 3
description: PyMongo - the Official MongoDB Python driver.
description_source: https://pypi.org/pypi/pymongo/json
latest_known_version: 4.20.3
latest_known_version_source: https://pypi.org/pypi/pymongo/json
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/pymongo
id: "pymongo"
name: "pymongo"
kind: "package"
ecosystem: "pypi"
vendor: "mongodb"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: PyMongo 4.20.2 can use stdlib SSL or PyOpenSSL, including the optional OCSP path. The active provider, MongoDB deployment and negotiated group policy are needed.
  sources:
    - id: search-key-exchange-1
      url: https://raw.githubusercontent.com/mongodb/mongo-python-driver/4.20.2/pymongo/ssl_support.py
      title: PyMongo 4.20.2 TLS providers
      published: null
      accessed: 2026-12-11
      quote: import pymongo.pyopenssl_context as _pyssl
    - id: search-key-exchange-2
      url: https://raw.githubusercontent.com/mongodb/mongo-python-driver/4.20.2/pymongo/ssl_support.py
      title: PyMongo 4.20.2 TLS providers
      published: null
      accessed: 2026-12-11
      quote: import ssl as _stdlibssl
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: PyMongo 4.20.2 can use stdlib SSL or PyOpenSSL. The active provider, MongoDB peer certificate and its signature policy are needed.
  sources:
    - id: search-signatures-1
      url: https://raw.githubusercontent.com/mongodb/mongo-python-driver/4.20.2/pymongo/ssl_support.py
      title: PyMongo 4.20.2 TLS providers
      published: null
      accessed: 2026-12-11
      quote: import pymongo.pyopenssl_context as _pyssl
    - id: search-signatures-2
      url: https://raw.githubusercontent.com/mongodb/mongo-python-driver/4.20.2/pymongo/ssl_support.py
      title: PyMongo 4.20.2 TLS providers
      published: null
      accessed: 2026-12-11
      quote: import ssl as _stdlibssl
summary: PyMongo 4.20.2 can use Python’s SSL module or PyOpenSSL. Hybrid exchange and certificate verification depend on the active provider and MongoDB server.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/pymongo/json
    title: PyPI publisher metadata for pymongo
    published: null
    accessed: '2026-12-03'
    quote: PyMongo - the Official MongoDB Python driver
    id: key-exchange-1
  - url: https://pypi.org/pypi/pymongo/json
    title: PyPI publisher metadata for pymongo
    published: null
    accessed: '2026-12-03'
    quote: PyMongo - the Official MongoDB Python driver
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/pymongo/4.20.2/json
    title: pymongo 4.20.2 registry dependency declaration
    quote: pyopenssl>=26.2.0
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: PyMongo TLS with OCSP extra
    operation: tls
    plane: data
    applies_when: The optional PyOpenSSL-based OCSP transport. Default Python ssl and data encryption have separate paths.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
        note: PyMongo 4.20.2 can use stdlib SSL or PyOpenSSL, including the optional OCSP path. The active provider, MongoDB deployment and negotiated group policy are needed.
        status: unknown
      - role: client
        capability: signatures
        source_refs:
          - search-signatures-1
          - search-signatures-2
        note: PyMongo 4.20.2 can use stdlib SSL or PyOpenSSL. The active provider, MongoDB peer certificate and its signature policy are needed.
        status: unknown
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: pyopenssl
        target: pypi/pyopenssl
        version_constraint: pyopenssl>=26.2.0; extra == "ocsp"
        applies_when: The optional PyOpenSSL-based OCSP transport. Default Python ssl and data encryption have separate paths.
        feature: OCSP TLS provider
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 4.20.2 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/backports-zstd
    constraint: '>=1.0.0; python_version < "3.14" and extra == "zstd"'
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
  - target: pypi/certifi
    constraint: '>=2023.7.22; (os_name == "nt" or sys_platform == "darwin") and extra == "encryption"'
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
  - target: pypi/certifi
    constraint: '>=2023.7.22; (os_name == "nt" or sys_platform == "darwin") and extra == "ocsp"'
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
  - target: pypi/cryptography
    constraint: '>=47.0.0; extra == "ocsp"'
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
  - target: pypi/dnspython
    constraint: <3.0.0,>=2.7.0
    usage: runtime
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
  - target: pypi/furo
    constraint: ==2025.12.19; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
    phase: build
  - target: pypi/importlib-metadata
    constraint: '>=7.0; python_version < "3.13" and extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
    phase: build
  - target: pypi/pykerberos
    constraint: '>=1.2.4; os_name != "nt" and extra == "gssapi"'
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
  - target: pypi/pymongo-auth-aws
    constraint: <2.0.0,>=1.3.0; extra == "aws"
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
  - target: pypi/pymongo-auth-aws
    constraint: <2.0.0,>=1.3.0; extra == "encryption"
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
  - target: pypi/pymongocrypt
    constraint: <2.0.0,>=1.21.0; extra == "encryption"
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
  - target: pypi/pyopenssl
    constraint: '>=26.2.0; extra == "ocsp"'
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
  - target: pypi/pytest
    constraint: '>=8.2; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
    phase: build
  - target: pypi/pytest-asyncio
    constraint: '>=0.24.0; extra == "test"'
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
    phase: build
  - target: pypi/python-snappy
    constraint: '>=0.7.3; extra == "snappy"'
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
  - target: pypi/readthedocs-sphinx-search
    constraint: ~=0.3; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
    phase: build
  - target: pypi/requests
    constraint: <3.0,>=2.23.0; extra == "ocsp"
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
  - target: pypi/service-identity
    constraint: '>=24.2.0; extra == "ocsp"'
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
  - target: pypi/sphinx
    constraint: <9,>=5.3; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
    phase: build
  - target: pypi/sphinx-autobuild
    constraint: '>=2024.10.3; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
    phase: build
  - target: pypi/sphinx-rtd-theme
    constraint: <4,>=3.1.0; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
    phase: build
  - target: pypi/sphinxcontrib-shellcheck
    constraint: <2,>=1.1.2; extra == "docs"
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
    phase: build
  - target: pypi/winkerberos
    constraint: '>=0.12.2; os_name == "nt" and extra == "gssapi"'
    usage: possible
    source: https://pypi.org/pypi/pymongo/4.20.3/json
    basis: declared
---

PyMongo 4.20.2 can use Python’s SSL module or PyOpenSSL. Hybrid exchange and certificate verification depend on the active provider and MongoDB server.
