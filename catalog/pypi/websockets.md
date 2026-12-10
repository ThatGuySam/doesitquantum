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
    accessed: '2026-12-03'
    quote: An implementation of the WebSocket Protocol (RFC 6455 & 7692)
    id: key-exchange-1
  - url: https://pypi.org/pypi/websockets/json
    title: PyPI publisher metadata for websockets
    published: null
    accessed: '2026-12-03'
    quote: An implementation of the WebSocket Protocol (RFC 6455 & 7692)
    id: signatures-1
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
dependencies: []
---

Check asyncio and Python ssl for the effective algorithms.
