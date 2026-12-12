---
schema_version: 3
description: A minimal low-level HTTP client.
description_source: https://pypi.org/pypi/httpcore/json
latest_known_version: 1.0.9
latest_known_version_source: https://pypi.org/pypi/httpcore/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/httpcore
id: "httpcore"
name: "httpcore"
kind: "package"
ecosystem: "pypi"
vendor: "encode"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: HTTPCore 1.0.9 creates its default context through Python ssl. The linked OpenSSL build, group policy and HTTPS peer must be identified.
  sources:
    - id: search-key-exchange-1
      url: https://raw.githubusercontent.com/encode/httpcore/1.0.9/httpcore/_ssl.py
      title: HTTPCore 1.0.9 SSL configuration
      published: null
      accessed: 2026-12-11
      quote: context = ssl.create_default_context()
    - id: search-key-exchange-2
      url: https://docs.python.org/3/library/ssl.html
      title: Python ssl module documentation
      published: null
      accessed: 2026-12-11
      quote: This module uses the OpenSSL library.
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: HTTPCore 1.0.9 creates its default context through Python ssl. The linked OpenSSL build and HTTPS peer certificate must be identified.
  sources:
    - id: search-signatures-1
      url: https://raw.githubusercontent.com/encode/httpcore/1.0.9/httpcore/_ssl.py
      title: HTTPCore 1.0.9 SSL configuration
      published: null
      accessed: 2026-12-11
      quote: context = ssl.create_default_context()
    - id: search-signatures-2
      url: https://docs.python.org/3/library/ssl.html
      title: Python ssl module documentation
      published: null
      accessed: 2026-12-11
      quote: This module uses the OpenSSL library.
summary: HTTPCore 1.0.9 delegates HTTPS to Python’s SSL context. The linked OpenSSL build, configuration and peer determine post-quantum support.
last_verified: "2026-12-06"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/httpcore/json
    title: PyPI publisher metadata for httpcore
    published: null
    accessed: 2026-12-03
    quote: A minimal low-level HTTP client.
    id: key-exchange-1
  - url: https://pypi.org/pypi/httpcore/json
    title: PyPI publisher metadata for httpcore
    published: null
    accessed: 2026-12-03
    quote: A minimal low-level HTTP client.
    id: signatures-1
  - id: provider-evidence
    url: https://raw.githubusercontent.com/encode/httpcore/master/httpcore/_ssl.py
    title: HTTPCore default SSL context
    published: null
    accessed: 2026-12-03
    quote: context = ssl.create_default_context()
  - id: trace-provider-4
    url: https://raw.githubusercontent.com/encode/httpcore/1.0.9/httpcore/_ssl.py
    title: HTTP Core system SSL context
    published: null
    accessed: 2026-12-10
    quote: context = ssl.create_default_context()
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: HTTPCore 1.0.9 delegates HTTPS to Python’s SSL context. The linked OpenSSL build, configuration and peer determine post-quantum support.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: needs-info
        note: HTTPCore 1.0.9 creates its default context through Python ssl. The linked OpenSSL build, group policy and HTTPS peer must be identified.
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
        basis: primary
        since_version: null
        algorithm: null
      - role: client
        capability: signatures
        source_refs:
          - search-signatures-1
          - search-signatures-2
        note: HTTPCore 1.0.9 creates its default context through Python ssl. The linked OpenSSL build and HTTPS peer certificate must be identified.
        status: unknown
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: requirement-1
        target: runtime/python
        version_constraint: Installed provider and application settings
        applies_when: Check Python ssl for the effective algorithms.
        feature: TLS group implementation
        source_refs:
          - provider-evidence
        selection: selected
        evaluation:
          status: unresolved
          note: The named provider is Python ssl. Verify the linked OpenSSL version and the chosen SSLContext.
  - id: trace-2
    label: HTTP Core system SSL context
    operation: tls
    plane: data
    applies_when: HTTP Core 1.0.9 HTTPS with its default SSL context.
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
        applies_when: HTTP Core 1.0.9 HTTPS with its default SSL context.
        feature: HTTP Core system SSL context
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
        applies_when: HTTP Core 1.0.9 HTTPS with its default SSL context.
        feature: HTTP Core system SSL context
        source_refs:
          - trace-provider-4
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: pypi/anyio
    constraint: <5.0,>=4.0; extra == "asyncio"
    usage: possible
    source: https://pypi.org/pypi/httpcore/1.0.9/json
    basis: declared
  - target: pypi/certifi
    constraint: "*"
    usage: runtime
    source: https://pypi.org/pypi/httpcore/1.0.9/json
    basis: declared
  - target: pypi/h11
    constraint: ">=0.16"
    usage: runtime
    source: https://pypi.org/pypi/httpcore/1.0.9/json
    basis: declared
  - target: pypi/h2
    constraint: <5,>=3; extra == "http2"
    usage: possible
    source: https://pypi.org/pypi/httpcore/1.0.9/json
    basis: declared
  - target: pypi/socksio
    constraint: ==1.*; extra == "socks"
    usage: possible
    source: https://pypi.org/pypi/httpcore/1.0.9/json
    basis: declared
  - target: pypi/trio
    constraint: <1.0,>=0.22.0; extra == "trio"
    usage: possible
    source: https://pypi.org/pypi/httpcore/1.0.9/json
    basis: declared
---

HTTPCore 1.0.9 delegates HTTPS to Python’s SSL context. The linked OpenSSL build, configuration and peer determine post-quantum support.
