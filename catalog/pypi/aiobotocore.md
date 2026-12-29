---
schema_version: 3
description: Async client for aws services using botocore and aiohttp.
description_source: https://pypi.org/pypi/aiobotocore/json
latest_known_version: 3.11.0
latest_known_version_source: https://pypi.org/pypi/aiobotocore/json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/aiobotocore
id: "aiobotocore"
name: "aiobotocore"
kind: "package"
ecosystem: "pypi"
vendor: "aio-libs"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The aiohttp session builds its SSL context with create_urllib3_context(). Check the Python SSL configuration for the negotiated group."
  sources:
    - url: "https://pypi.org/pypi/aiobotocore/json"
      title: "PyPI publisher metadata for aiobotocore"
      published: null
      accessed: "2026-12-03"
      quote: "Async client for aws services using botocore and aiohttp"
    - url: "https://raw.githubusercontent.com/aio-libs/aiobotocore/3.10.0/aiobotocore/httpsession.py"
      title: "aiobotocore 3.10.0 HTTPS session"
      published: null
      accessed: "2026-12-25"
      quote: "return create_urllib3_context()"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from aiohttp and Python ssl."
  sources:
    - url: "https://pypi.org/pypi/aiobotocore/json"
      title: "PyPI publisher metadata for aiobotocore"
      published: null
      accessed: "2026-12-03"
      quote: "Async client for aws services using botocore and aiohttp"
summary: "The default aiobotocore session uses aiohttp and builds its SSL context with create_urllib3_context(). The Python TLS settings and peer determine key exchange."
last_verified: "2026-12-25"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/aiobotocore/json
    title: PyPI publisher metadata for aiobotocore
    published: null
    accessed: '2026-12-03'
    quote: Async client for aws services using botocore and aiohttp
    id: key-exchange-1
  - url: https://pypi.org/pypi/aiobotocore/json
    title: PyPI publisher metadata for aiobotocore
    published: null
    accessed: '2026-12-03'
    quote: Async client for aws services using botocore and aiohttp
    id: signatures-1
  - id: registry-1
    url: https://pypi.org/pypi/aiobotocore/3.10.0/json
    title: aiobotocore 3.10.0 registry dependency declaration
    quote: aiohttp<4.0.0,>=3.14.0
    published: null
    accessed: '2026-12-03'
  - id: implementation
    url: https://raw.githubusercontent.com/aio-libs/aiobotocore/3.10.0/aiobotocore/httpsession.py
    title: aiobotocore 3.10.0 HTTPS session
    published: null
    accessed: '2026-12-25'
    quote: "return create_urllib3_context()"
scopes:
  - id: tls
    label: aiobotocore default HTTP session
    operation: tls
    plane: data
    applies_when: The application sends AWS requests through the default aiobotocore HTTPS session.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - implementation
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: The aiohttp session builds its SSL context with create_urllib3_context(). Check the Python SSL configuration for the negotiated group.
        source_refs:
          - implementation
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: aiohttp
        target: pypi/aiohttp
        version_constraint: aiohttp<4.0.0,>=3.14.0
        applies_when: The default session uses aiohttp as the asynchronous HTTP client.
        feature: Default asynchronous HTTP transport
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 3.10.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: pypi/aiohttp
    constraint: <4.0.0,>=3.14.0
    usage: runtime
    source: https://pypi.org/pypi/aiobotocore/3.11.0/json
    basis: declared
  - target: pypi/aioitertools
    constraint: <1.0.0,>=0.5.1
    usage: runtime
    source: https://pypi.org/pypi/aiobotocore/3.11.0/json
    basis: declared
  - target: pypi/anyio
    constraint: <5,>=4.11.0; extra == "httpx"
    usage: possible
    source: https://pypi.org/pypi/aiobotocore/3.11.0/json
    basis: declared
  - target: pypi/anyio
    constraint: <5,>=4.11.0; extra == "httpx2"
    usage: possible
    source: https://pypi.org/pypi/aiobotocore/3.11.0/json
    basis: declared
  - target: pypi/botocore
    constraint: <1.44.24,>=1.44.21
    usage: runtime
    source: https://pypi.org/pypi/aiobotocore/3.11.0/json
    basis: declared
  - target: pypi/httpx
    constraint: <0.29,>=0.25.1; extra == "httpx"
    usage: possible
    source: https://pypi.org/pypi/aiobotocore/3.11.0/json
    basis: declared
  - target: pypi/httpx2
    constraint: <3.0.0,>=2.0; extra == "httpx2"
    usage: possible
    source: https://pypi.org/pypi/aiobotocore/3.11.0/json
    basis: declared
  - target: pypi/jmespath
    constraint: <2.0.0,>=0.7.1
    usage: runtime
    source: https://pypi.org/pypi/aiobotocore/3.11.0/json
    basis: declared
  - target: pypi/multidict
    constraint: <8.0.0,>=6.0.0
    usage: runtime
    source: https://pypi.org/pypi/aiobotocore/3.11.0/json
    basis: declared
  - target: pypi/python-dateutil
    constraint: <3.0.0,>=2.1
    usage: runtime
    source: https://pypi.org/pypi/aiobotocore/3.11.0/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: <5.0.0,>=4.14.0; python_version < "3.11"
    usage: possible
    source: https://pypi.org/pypi/aiobotocore/3.11.0/json
    basis: declared
  - target: pypi/wrapt
    constraint: <3.0.0,>=1.10.10
    usage: runtime
    source: https://pypi.org/pypi/aiobotocore/3.11.0/json
    basis: declared
---

The default aiobotocore session uses aiohttp and builds its SSL context with create_urllib3_context(). The Python TLS settings and peer determine key exchange.
