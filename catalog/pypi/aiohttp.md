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
summary: "The aiohttp client accepts a Python SSL context for HTTPS. The context settings, linked OpenSSL version and peer determine the negotiated algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://docs.aiohttp.org/en/stable/client_advanced.html
    title: aiohttp advanced client documentation
    published: null
    accessed: 2026-12-03
    quote: When supplying a custom ssl.SSLContext instance
    id: key-exchange-1
  - url: https://docs.aiohttp.org/en/stable/client_advanced.html
    title: aiohttp advanced client documentation
    published: null
    accessed: 2026-12-03
    quote: When supplying a custom ssl.SSLContext instance
    id: signatures-1
  - id: aiohttp-ssl
    url: https://docs.aiohttp.org/en/stable/client_reference.html
    title: aiohttp ClientSession TLS options
    quote: ssl.create_default_context()
    published: null
    accessed: 2026-12-03
  - id: trace-provider-4
    url: https://raw.githubusercontent.com/aio-libs/aiohttp/v3.14.5/aiohttp/connector.py
    title: aiohttp system SSL context
    published: null
    accessed: 2026-12-10
    quote: ssl.create_default_context()
scopes:
  - id: tls
    label: aiohttp client HTTPS
    operation: tls
    plane: data
    applies_when: The aiohttp client sends an HTTPS request.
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
        applies_when: The client uses the default Python SSL context or one supplied by the application.
        feature: CPython SSLContext for this TLS operation
        source_refs:
          - aiohttp-ssl
        selection: selected
        evaluation:
          status: unresolved
          note: Check the OpenSSL version loaded by the Python interpreter and the effective SSLContext.
  - id: trace-2
    label: aiohttp system SSL context
    operation: tls
    plane: data
    applies_when: HTTPS using aiohttp 3.14.5 with the default verified SSL context.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-4
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: runtime/python
        version_constraint: CPython ssl with the linked OpenSSL
        applies_when: HTTPS using aiohttp 3.14.5 with the default verified SSL context.
        feature: aiohttp system SSL context
        source_refs:
          - trace-provider-4
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: runtime/python
        version_constraint: CPython ssl with the linked OpenSSL
        applies_when: HTTPS using aiohttp 3.14.5 with the default verified SSL context.
        feature: aiohttp system SSL context
        source_refs:
          - trace-provider-4
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: pypi/aiodns
    constraint: '>=3.3.0; (sys_platform != "android" and sys_platform != "ios") and extra == "speedups"'
    usage: possible
    source: https://pypi.org/pypi/aiohttp/3.14.5/json
    basis: declared
  - target: pypi/aiohappyeyeballs
    constraint: ">=2.5.0"
    usage: runtime
    source: https://pypi.org/pypi/aiohttp/3.14.5/json
    basis: declared
  - target: pypi/aiosignal
    constraint: ">=1.4.0"
    usage: runtime
    source: https://pypi.org/pypi/aiohttp/3.14.5/json
    basis: declared
  - target: pypi/async-timeout
    constraint: <6.0,>=4.0; python_version < "3.11"
    usage: possible
    source: https://pypi.org/pypi/aiohttp/3.14.5/json
    basis: declared
  - target: pypi/attrs
    constraint: ">=17.3.0"
    usage: runtime
    source: https://pypi.org/pypi/aiohttp/3.14.5/json
    basis: declared
  - target: pypi/backports-zstd
    constraint: ; (platform_python_implementation == "CPython" and python_version < "3.14" and sys_platform != "android" and sys_platform != "ios") and extra == "speedups"
    usage: possible
    source: https://pypi.org/pypi/aiohttp/3.14.5/json
    basis: declared
  - target: pypi/brotli
    constraint: '>=1.2; (platform_python_implementation == "CPython" and sys_platform != "android" and sys_platform != "ios") and extra == "speedups"'
    usage: possible
    source: https://pypi.org/pypi/aiohttp/3.14.5/json
    basis: declared
  - target: pypi/brotlicffi
    constraint: '>=1.2; platform_python_implementation != "CPython" and extra == "speedups"'
    usage: possible
    source: https://pypi.org/pypi/aiohttp/3.14.5/json
    basis: declared
  - target: pypi/frozenlist
    constraint: ">=1.1.1"
    usage: runtime
    source: https://pypi.org/pypi/aiohttp/3.14.5/json
    basis: declared
  - target: pypi/multidict
    constraint: <8.0,>=4.5
    usage: runtime
    source: https://pypi.org/pypi/aiohttp/3.14.5/json
    basis: declared
  - target: pypi/propcache
    constraint: ">=0.2.0"
    usage: runtime
    source: https://pypi.org/pypi/aiohttp/3.14.5/json
    basis: declared
  - target: pypi/typing-extensions
    constraint: '>=4.4; python_version < "3.13"'
    usage: possible
    source: https://pypi.org/pypi/aiohttp/3.14.5/json
    basis: declared
  - target: pypi/yarl
    constraint: <2.0,>=1.25.1
    usage: runtime
    source: https://pypi.org/pypi/aiohttp/3.14.5/json
    basis: declared
---

The aiohttp client accepts a Python SSL context for HTTPS. The context settings, linked OpenSSL version and peer determine the negotiated algorithms.
