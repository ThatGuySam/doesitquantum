---
schema_version: 3
description: HTTP library with thread-safe connection pooling, file post, and more.
description_source: https://pypi.org/pypi/urllib3/json
latest_known_version: 2.8.1
latest_known_version_source: https://pypi.org/pypi/urllib3/json
latest_known_version_checked: 2026-12-15
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/urllib3
id: "urllib3"
name: "urllib3"
kind: "package"
ecosystem: "pypi"
vendor: "urllib3"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Python ssl and linked OpenSSL."
  sources:
    - url: "https://raw.githubusercontent.com/urllib3/urllib3/2.8.1/src/urllib3/util/ssl_.py"
      title: "raw.githubusercontent.com · ssl_.py"
      published: null
      accessed: "2026-12-21"
      quote: "context = SSLContext("
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Python ssl and linked OpenSSL."
  sources:
    - url: "https://raw.githubusercontent.com/urllib3/urllib3/2.8.1/src/urllib3/util/ssl_.py"
      title: "raw.githubusercontent.com · ssl_.py"
      published: null
      accessed: "2026-12-21"
      quote: "context = SSLContext("
summary: "urllib3 can create a Python SSL context for HTTPS. The linked OpenSSL library and context settings determine which TLS groups the client offers."
last_verified: "2026-12-21"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/urllib3/urllib3/2.8.1/src/urllib3/util/ssl_.py
    title: raw.githubusercontent.com · ssl_.py
    published: null
    accessed: '2026-12-21'
    quote: context = SSLContext(
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/urllib3/urllib3/2.8.1/src/urllib3/util/ssl_.py
    title: raw.githubusercontent.com · ssl_.py
    published: null
    accessed: '2026-12-21'
    quote: context = SSLContext(
    id: signatures-1
  - id: urllib3-ssl
    url: https://raw.githubusercontent.com/urllib3/urllib3/2.8.1/src/urllib3/util/ssl_.py
    title: urllib3 2.8.1 · SSL context
    quote: context = SSLContext(PROTOCOL_TLS_CLIENT)
    published: null
    accessed: '2026-12-21'
scopes:
  - id: tls
    label: urllib3 HTTPS using Python SSL
    operation: tls
    plane: data
    applies_when: The application sends an HTTPS request through urllib3 with Python SSL.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - urllib3-ssl
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Python ssl and linked OpenSSL.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: python
        target: runtime/python
        version_constraint: The running Python interpreter and ssl/OpenSSL build
        applies_when: The connection uses Python’s SSLContext with a client TLS configuration.
        feature: CPython SSLContext for this TLS operation
        source_refs:
          - urllib3-ssl
        selection: selected
        evaluation:
          status: unresolved
          note: Check the OpenSSL version loaded by the Python interpreter and the effective SSLContext.
dependencies:
  - target: pypi/backports-zstd
    constraint: '>=1.0.0; python_version < "3.14" and extra == "zstd"'
    usage: possible
    source: https://pypi.org/pypi/urllib3/2.8.1/json
    basis: declared
  - target: pypi/brotli
    constraint: '>=1.2.0; platform_python_implementation == "CPython" and extra == "brotli"'
    usage: possible
    source: https://pypi.org/pypi/urllib3/2.8.1/json
    basis: declared
  - target: pypi/brotlicffi
    constraint: '>=1.2.1.0; platform_python_implementation != "CPython" and extra == "brotli"'
    usage: possible
    source: https://pypi.org/pypi/urllib3/2.8.1/json
    basis: declared
  - target: pypi/h2
    constraint: <5,>=4; extra == "h2"
    usage: possible
    source: https://pypi.org/pypi/urllib3/2.8.1/json
    basis: declared
  - target: pypi/pysocks
    constraint: '!=1.5.7,<2.0,>=1.5.6; extra == "socks"'
    usage: possible
    source: https://pypi.org/pypi/urllib3/2.8.1/json
    basis: declared
---

urllib3 can create a Python SSL context for HTTPS. The linked OpenSSL library and context settings determine which TLS groups the client offers.
