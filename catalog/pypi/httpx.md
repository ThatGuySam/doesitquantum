---
schema_version: 3
description: The next generation HTTP client.
description_source: https://pypi.org/pypi/httpx/json
latest_known_version: 0.29.0
latest_known_version_source: https://pypi.org/pypi/httpx/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/httpx
id: "httpx"
name: httpx (Python package)
kind: "package"
ecosystem: "pypi"
vendor: "encode"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "HTTPX uses a Python SSL context. The linked OpenSSL version, peer and certificate determine the negotiated protection."
  sources:
    - url: "https://raw.githubusercontent.com/encode/httpx/master/docs/advanced/ssl.md"
      title: "HTTPX SSL documentation source"
      published: null
      accessed: "2026-12-03"
      quote: "ctx = ssl.create_default_context(cafile=certifi.where())"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "HTTPX uses a Python SSL context. The linked OpenSSL version, peer and certificate determine the negotiated protection."
  sources:
    - url: "https://raw.githubusercontent.com/encode/httpx/master/docs/advanced/ssl.md"
      title: "HTTPX SSL documentation source"
      published: null
      accessed: "2026-12-03"
      quote: "ctx = ssl.create_default_context(cafile=certifi.where())"
summary: "Check httpcore and Python ssl for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/encode/httpx/master/docs/advanced/ssl.md
    title: HTTPX SSL documentation source
    published: null
    accessed: '2026-12-03'
    quote: ctx = ssl.create_default_context(cafile=certifi.where())
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/encode/httpx/master/docs/advanced/ssl.md
    title: HTTPX SSL documentation source
    published: null
    accessed: '2026-12-03'
    quote: ctx = ssl.create_default_context(cafile=certifi.where())
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/httpx/0.29.0/json
    title: httpx 0.29.0 registry dependency declaration
    quote: httpcore==1.*
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: HTTPX default outbound HTTPS
    operation: tls
    plane: data
    applies_when: Check httpcore and Python ssl for the effective algorithms.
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
        status: unknown
        note: HTTPX uses a Python SSL context. The linked OpenSSL version, peer and certificate determine the negotiated protection.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: httpcore
        target: pypi/httpcore
        version_constraint: httpcore==1.*
        applies_when: Check httpcore and Python ssl for the effective algorithms.
        feature: HTTPX standard HTTP transport
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.29.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/anyio
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/httpx/0.29.0/json
    basis: declared
  - target: pypi/brotli
    constraint: ; platform_python_implementation == "CPython" and extra == "brotli"
    usage: possible
    source: https://pypi.org/pypi/httpx/0.29.0/json
    basis: declared
  - target: pypi/brotlicffi
    constraint: ; platform_python_implementation != "CPython" and extra == "brotli"
    usage: possible
    source: https://pypi.org/pypi/httpx/0.29.0/json
    basis: declared
  - target: pypi/certifi
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/httpx/0.29.0/json
    basis: declared
  - target: pypi/click
    constraint: ==8.*; extra == "cli"
    usage: possible
    source: https://pypi.org/pypi/httpx/0.29.0/json
    basis: declared
  - target: pypi/h2
    constraint: <5,>=3; extra == "http2"
    usage: possible
    source: https://pypi.org/pypi/httpx/0.29.0/json
    basis: declared
  - target: pypi/httpcore
    constraint: ==1.*
    usage: runtime
    source: https://pypi.org/pypi/httpx/0.29.0/json
    basis: declared
  - target: pypi/idna
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/httpx/0.29.0/json
    basis: declared
  - target: pypi/pygments
    constraint: ==2.*; extra == "cli"
    usage: possible
    source: https://pypi.org/pypi/httpx/0.29.0/json
    basis: declared
  - target: pypi/rich
    constraint: <15,>=10; extra == "cli"
    usage: possible
    source: https://pypi.org/pypi/httpx/0.29.0/json
    basis: declared
  - target: pypi/socksio
    constraint: ==1.*; extra == "socks"
    usage: possible
    source: https://pypi.org/pypi/httpx/0.29.0/json
    basis: declared
  - target: pypi/zstandard
    constraint: '>=0.18.0; extra == "zstd"'
    usage: possible
    source: https://pypi.org/pypi/httpx/0.29.0/json
    basis: declared
---

Check httpcore and Python ssl for the effective algorithms.
