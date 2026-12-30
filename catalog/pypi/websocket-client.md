---
schema_version: 3
description: WebSocket client for Python with low level API options.
description_source: https://pypi.org/pypi/websocket-client/json
latest_known_version: 1.9.2
latest_known_version_source: https://pypi.org/pypi/websocket-client/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The documented interface implements a network client, network requests, or a transport.
aliases: []
registry: pypi/websocket-client
id: websocket-client
name: websocket-client
kind: package
ecosystem: pypi
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The documented interface implements a network client, network requests, or a transport.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/websocket-client/websocket-client/
dependencies:
  - target: pypi/myst-parser
    constraint: '>=2.0.0; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/websocket-client/1.9.2/json
    basis: declared
    phase: build
  - target: pypi/pytest
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/websocket-client/1.9.2/json
    basis: declared
    phase: build
  - target: pypi/python-socks
    constraint: ; extra == "optional"
    usage: possible
    source: https://pypi.org/pypi/websocket-client/1.9.2/json
    basis: declared
  - target: pypi/sphinx
    constraint: '>=6.0; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/websocket-client/1.9.2/json
    basis: declared
    phase: build
  - target: pypi/sphinx-rtd-theme
    constraint: '>=1.1.0; extra == "docs"'
    usage: possible
    source: https://pypi.org/pypi/websocket-client/1.9.2/json
    basis: declared
    phase: build
  - target: pypi/websockets
    constraint: ; extra == "test"
    usage: possible
    source: https://pypi.org/pypi/websocket-client/1.9.2/json
    basis: declared
    phase: build
  - target: pypi/wsaccel
    constraint: ; extra == "optional"
    usage: possible
    source: https://pypi.org/pypi/websocket-client/1.9.2/json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/websocket-client/websocket-client/v1.9.2/websocket/_http.py
    title: Python WebSocket TLS transport
    published: null
    accessed: 2026-12-10
    quote: ssl.SSLContext
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The documented interface implements a network client, network requests, or a transport.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: Python WebSocket TLS transport
    operation: tls
    plane: data
    applies_when: wss connections with the default Python SSL context.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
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
        version_constraint: Provider used by the cited transport path
        applies_when: wss connections with the default Python SSL context.
        feature: Python WebSocket TLS transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: runtime/python
        version_constraint: Provider used by the cited transport path
        applies_when: wss connections with the default Python SSL context.
        feature: Python WebSocket TLS transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The documented interface implements a network client, network requests, or a transport.
