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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from asyncio and Python ssl."
  sources:
    - url: "https://pypi.org/pypi/websockets/json"
      title: "PyPI publisher metadata for websockets"
      published: null
      accessed: "2026-12-03"
      quote: "An implementation of the WebSocket Protocol (RFC 6455 & 7692)"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from asyncio and Python ssl."
  sources:
    - url: "https://pypi.org/pypi/websockets/json"
      title: "PyPI publisher metadata for websockets"
      published: null
      accessed: "2026-12-03"
      quote: "An implementation of the WebSocket Protocol (RFC 6455 & 7692)"
summary: "Check asyncio and Python ssl for the effective algorithms."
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
    applies_when: Check asyncio and Python ssl for the effective algorithms.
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
        status: unknown
        note: Inherits from asyncio and Python ssl.
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: unknown
        note: Inherits from asyncio and Python ssl.
        source_refs:
          - key-exchange-1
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

Check asyncio and Python ssl for the effective algorithms.
