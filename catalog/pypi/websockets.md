---
schema_version: 3
description: An implementation of the WebSocket Protocol (RFC 6455 and 7692).
description_source: https://pypi.org/pypi/websockets/json
latest_known_version: "17.4"
latest_known_version_source: https://pypi.org/pypi/websockets/json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: pypi/websockets
id: "websockets"
name: "websockets"
kind: "package"
ecosystem: "pypi"
vendor: "Project maintainers"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: The asyncio client creates a Python SSL context for wss:// if the caller supplies none. The actual OpenSSL build, custom context if used and the peer's groups are needed.
  sources:
    - id: search-key-exchange-1
      url: https://raw.githubusercontent.com/python-websockets/websockets/17.4/src/websockets/asyncio/client.py
      title: websockets 17.4 asyncio client
      published: null
      accessed: 2026-12-11
      quote: ssl = ssl_module.create_default_context()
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
  note: The asyncio client creates a Python SSL context for wss:// if the caller supplies none. Authentication also depends on the configured context and the WebSocket peer certificate.
  sources:
    - id: search-signatures-1
      url: https://raw.githubusercontent.com/python-websockets/websockets/17.4/src/websockets/asyncio/client.py
      title: websockets 17.4 asyncio client
      published: null
      accessed: 2026-12-11
      quote: ssl = ssl_module.create_default_context()
    - id: search-signatures-2
      url: https://docs.python.org/3/library/ssl.html
      title: Python ssl module documentation
      published: null
      accessed: 2026-12-11
      quote: This module uses the OpenSSL library.
summary: The websockets asyncio client uses Python’s SSL context for secure connections by default. Post-quantum support depends on the TLS provider and peer.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://pypi.org/pypi/websockets/json
    title: PyPI publisher metadata for websockets
    published: null
    accessed: 2026-12-03
    quote: An implementation of the WebSocket Protocol (RFC 6455 & 7692)
    id: key-exchange-1
  - url: https://pypi.org/pypi/websockets/json
    title: PyPI publisher metadata for websockets
    published: null
    accessed: 2026-12-03
    quote: An implementation of the WebSocket Protocol (RFC 6455 & 7692)
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/python-websockets/websockets/17.4/src/websockets/asyncio/client.py
    title: websockets asyncio TLS client
    published: null
    accessed: 2026-12-10
    quote: create_default_context
scopes:
  - id: tls
    label: Secure WebSocket endpoint
    operation: tls
    plane: data
    applies_when: The websockets asyncio client uses Python’s SSL context for secure connections by default. Post-quantum support depends on the TLS provider and peer.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        source_refs:
          - search-key-exchange-1
          - search-key-exchange-2
        note: The asyncio client creates a Python SSL context for wss:// if the caller supplies none. The actual OpenSSL build, custom context if used and the peer's groups are needed.
        status: unknown
      - role: server
        capability: key_exchange
        status: unknown
        note: Inherits from asyncio and Python ssl.
        source_refs:
          - key-exchange-1
      - role: client
        capability: signatures
        source_refs:
          - search-signatures-1
          - search-signatures-2
        note: The asyncio client creates a Python SSL context for wss:// if the caller supplies none. Authentication also depends on the configured context and the WebSocket peer certificate.
        status: unknown
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: websockets asyncio TLS client
    operation: tls
    plane: data
    applies_when: Default asyncio TLS context for a wss URI.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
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
        applies_when: Default asyncio TLS context for a wss URI.
        feature: websockets asyncio TLS client
        source_refs:
          - trace-provider-3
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
        applies_when: Default asyncio TLS context for a wss URI.
        feature: websockets asyncio TLS client
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies: []
---

The websockets asyncio client uses Python’s SSL context for secure connections by default. Post-quantum support depends on the TLS provider and peer.
