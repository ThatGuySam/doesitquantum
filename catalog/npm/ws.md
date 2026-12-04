---
schema_version: 2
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
summary: "Check Node.js tls via HTTPS for the effective algorithms."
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
scopes:
  - id: tls
    label: Secure WebSocket endpoint
    operation: tls
    plane: data
    applies_when: Check Node.js tls via HTTPS for the effective algorithms.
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
        note: Inherits from Node.js tls via HTTPS.
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: unknown
        note: Inherits from Node.js tls via HTTPS.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check Node.js tls via HTTPS for the effective algorithms.
