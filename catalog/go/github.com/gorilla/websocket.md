---
schema_version: 3
description: Package websocket implements the WebSocket protocol defined in RFC 6455.
description_source: https://pkg.go.dev/github.com/gorilla/websocket
latest_known_version: v1.5.3
latest_known_version_source: https://proxy.golang.org/github.com/gorilla/websocket/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/github.com/gorilla/websocket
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
summary: "Gorilla WebSocket uses Go’s TLS client for secure WebSocket connections. The Go TLS settings and peer determine the negotiated algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/gorilla/websocket
    title: gorilla/websocket repository description
    published: null
    accessed: 2026-12-03
    quote: Package gorilla/websocket is a fast, well-tested and widely used WebSocket implementation for Go.
    id: key-exchange-1
  - url: https://github.com/gorilla/websocket
    title: gorilla/websocket repository description
    published: null
    accessed: 2026-12-03
    quote: Package gorilla/websocket is a fast, well-tested and widely used WebSocket implementation for Go.
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/gorilla/websocket/v1.5.3/client.go
    title: Gorilla WebSocket TLS client
    published: null
    accessed: 2026-12-10
    quote: tls.Client
scopes:
  - id: tls
    label: HTTP/2 or WebSocket TLS endpoints
    operation: tls
    plane: data
    applies_when: The client opens a secure WebSocket connection over WSS.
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
  - id: trace-2
    label: Gorilla WebSocket TLS client
    operation: tls
    plane: data
    applies_when: wss connections using the default TLS dialer.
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
        target: go/crypto/tls
        version_constraint: Go crypto/tls from the selected toolchain
        applies_when: wss connections using the default TLS dialer.
        feature: Gorilla WebSocket TLS client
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
        target: go/crypto/tls
        version_constraint: Go crypto/tls from the selected toolchain
        applies_when: wss connections using the default TLS dialer.
        feature: Gorilla WebSocket TLS client
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies: []
---

Gorilla WebSocket uses Go’s TLS client for secure WebSocket connections. The Go TLS settings and peer determine the negotiated algorithms.
