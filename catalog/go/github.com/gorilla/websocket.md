---
schema_version: 2
id: "github.com/gorilla/websocket"
name: "github.com/gorilla/websocket"
kind: "package"
ecosystem: "go"
vendor: "gorilla"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go net/http and crypto/tls for WSS."
  sources:
    - url: "https://github.com/gorilla/websocket"
      title: "gorilla/websocket repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Package gorilla/websocket is a fast, well-tested and widely used WebSocket implementation for Go."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go net/http and crypto/tls for WSS."
  sources:
    - url: "https://github.com/gorilla/websocket"
      title: "gorilla/websocket repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Package gorilla/websocket is a fast, well-tested and widely used WebSocket implementation for Go."
summary: "Check Go net/http and crypto/tls for WSS for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/gorilla/websocket
    title: gorilla/websocket repository description
    published: null
    accessed: '2026-12-03'
    quote: Package gorilla/websocket is a fast, well-tested and widely used WebSocket implementation for Go.
    id: key-exchange-1
  - url: https://github.com/gorilla/websocket
    title: gorilla/websocket repository description
    published: null
    accessed: '2026-12-03'
    quote: Package gorilla/websocket is a fast, well-tested and widely used WebSocket implementation for Go.
    id: signatures-1
scopes:
  - id: tls
    label: HTTP/2 or WebSocket TLS endpoints
    operation: tls
    plane: data
    applies_when: Check Go net/http and crypto/tls for WSS for the effective algorithms.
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
        note: Inherits from Go net/http and crypto/tls for WSS.
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: unknown
        note: Inherits from Go net/http and crypto/tls for WSS.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check Go net/http and crypto/tls for WSS for the effective algorithms.
