---
schema_version: 3
description: Async http client/server framework (asyncio).
description_source: https://pypi.org/pypi/aiohttp/json
latest_known_version: 3.14.5
latest_known_version_source: https://pypi.org/pypi/aiohttp/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/aiohttp
id: "aiohttp"
name: "aiohttp"
kind: "package"
ecosystem: "pypi"
vendor: "aio-libs"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "aiohttp accepts a Python SSL context. The linked OpenSSL version and peer determine what is negotiated."
  sources:
    - url: "https://docs.aiohttp.org/en/stable/client_advanced.html"
      title: "aiohttp advanced client documentation"
      published: null
      accessed: "2026-12-03"
      quote: "When supplying a custom ssl.SSLContext instance"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "aiohttp accepts a Python SSL context. The linked OpenSSL version and peer determine what is negotiated."
  sources:
    - url: "https://docs.aiohttp.org/en/stable/client_advanced.html"
      title: "aiohttp advanced client documentation"
      published: null
      accessed: "2026-12-03"
      quote: "When supplying a custom ssl.SSLContext instance"
summary: "Check asyncio and Python ssl for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://docs.aiohttp.org/en/stable/client_advanced.html
    title: aiohttp advanced client documentation
    published: null
    accessed: '2026-12-03'
    quote: When supplying a custom ssl.SSLContext instance
    id: key-exchange-1
  - url: https://docs.aiohttp.org/en/stable/client_advanced.html
    title: aiohttp advanced client documentation
    published: null
    accessed: '2026-12-03'
    quote: When supplying a custom ssl.SSLContext instance
    id: signatures-1
  - id: aiohttp-ssl
    url: https://docs.aiohttp.org/en/stable/client_reference.html
    title: aiohttp ClientSession TLS options
    quote: ssl.create_default_context()
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: aiohttp client HTTPS
    operation: tls
    plane: data
    applies_when: Check asyncio and Python ssl for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - aiohttp-ssl
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: aiohttp accepts a Python SSL context. The linked OpenSSL version and peer determine what is negotiated.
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
        applies_when: Check asyncio and Python ssl for the effective algorithms.
        feature: CPython SSLContext for this TLS operation
        source_refs:
          - aiohttp-ssl
        selection: selected
        evaluation:
          status: unresolved
          note: Check the OpenSSL version loaded by the Python interpreter and the effective SSLContext.
---

Check asyncio and Python ssl for the effective algorithms.
