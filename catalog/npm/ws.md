---
schema_version: 3
description: ws provides a WebSocket client and server for Node.js.
description_source: https://registry.npmjs.org/ws/latest
latest_known_version: 8.23.4
latest_known_version_source: https://registry.npmjs.org/ws/latest
latest_known_version_checked: 2026-12-19
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/ws
id: "ws"
name: "ws"
kind: "package"
ecosystem: "npm"
vendor: "websockets"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls via HTTPS."
  sources:
    - url: "https://registry.npmjs.org/ws/latest"
      title: "npm publisher metadata for ws"
      published: null
      accessed: "2026-12-03"
      quote: "Simple to use, blazing fast and thoroughly tested websocket client and server for Node.js"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls via HTTPS."
  sources:
    - url: "https://registry.npmjs.org/ws/latest"
      title: "npm publisher metadata for ws"
      published: null
      accessed: "2026-12-03"
      quote: "Simple to use, blazing fast and thoroughly tested websocket client and server for Node.js"
summary: "The ws client can open secure WebSocket connections through Node.js TLS. The client and HTTPS server settings determine the handshake algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://registry.npmjs.org/ws/latest
    title: npm publisher metadata for ws
    published: null
    accessed: '2026-12-03'
    quote: Simple to use, blazing fast and thoroughly tested websocket client and server for Node.js
    id: key-exchange-1
  - url: https://registry.npmjs.org/ws/latest
    title: npm publisher metadata for ws
    published: null
    accessed: '2026-12-03'
    quote: Simple to use, blazing fast and thoroughly tested websocket client and server for Node.js
    id: signatures-1
  - id: provider-evidence
    url: https://raw.githubusercontent.com/websockets/ws/master/lib/websocket.js
    title: ws client TLS connector
    published: null
    accessed: '2026-12-03'
    quote: return tls.connect(options);
scopes:
  - id: tls
    label: Secure WebSocket endpoint
    operation: tls
    plane: data
    applies_when: A ws client or server establishes a secure WebSocket connection over WSS.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        note: Inherits from Node.js tls via HTTPS.
        source_refs:
          - key-exchange-1
      - role: client
        capability: key_exchange
        status: needs-info
        note: The ws client uses the Node TLS socket on WSS. Its loaded Node build and settings determine the offer.
        source_refs:
          - provider-evidence
        basis: primary
        since_version: null
        algorithm: null
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: requirement-1
        target: runtime/nodejs
        version_constraint: Installed provider and application settings
        applies_when: Node.js handles TLS for the secure WebSocket connection.
        feature: TLS group implementation
        source_refs:
          - provider-evidence
        selection: selected
        evaluation:
          status: unresolved
          note: The ws client uses the Node TLS socket on WSS. Its loaded Node build and settings determine the offer.
dependencies:
  - target: npm/bufferutil
    constraint: ^4.0.1
    usage: possible
    source: https://registry.npmjs.org/ws/8.23.4
    basis: declared
  - target: npm/utf-8-validate
    constraint: ">=5.0.2"
    usage: possible
    source: https://registry.npmjs.org/ws/8.23.4
    basis: declared
---

The ws client can open secure WebSocket connections through Node.js TLS. The client and HTTPS server settings determine the handshake algorithms.
