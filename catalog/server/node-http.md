---
schema_version: 3
description: The Node.js HTTP module provides HTTP clients and servers.
description_source: https://nodejs.org/api/http.html
latest_known_version: v26.15.0
latest_known_version_source: https://nodejs.org/dist/index.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: direct
  reason: This module opens HTTP connections and accepts network requests.
aliases: []
id: "node-http"
name: "Node.js node:http"
kind: "server"
ecosystem: "server"
vendor: "Node.js"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-pq
  since_version: null
  algorithm: null
  note: The plain HTTP server has no TLS handshake.
  sources:
    - url: https://nodejs.org/api/https.html
      title: HTTPS | Node.js v26.14.0 Documentation
      published: null
      accessed: 2026-12-03
      quote: HTTPS is the HTTP protocol over TLS/SSL. In Node.js this is implemented as a separate module.
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "The plain HTTP server has no TLS certificate."
  sources:
    - url: "https://nodejs.org/api/https.html"
      title: "HTTPS | Node.js v26.14.0 Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "HTTPS is the HTTP protocol over TLS/SSL. In Node.js this is implemented as a separate module."
summary: "Use node:https or inspect the proxy that terminates TLS."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: http
scope_sources:
  - url: https://nodejs.org/api/https.html
    title: HTTPS | Node.js v26.14.0 Documentation
    published: null
    accessed: 2026-12-03
    quote: HTTPS is the HTTP protocol over TLS/SSL. In Node.js this is implemented as a separate module.
    id: key-exchange-1
  - url: https://nodejs.org/api/https.html
    title: HTTPS | Node.js v26.14.0 Documentation
    published: null
    accessed: 2026-12-03
    quote: HTTPS is the HTTP protocol over TLS/SSL. In Node.js this is implemented as a separate module.
    id: signatures-1
  - id: trace-provider-3
    url: https://nodejs.org/download/release/v26.15.0/docs/api/https.html
    title: Node HTTPS server
    published: null
    accessed: 2026-12-10
    quote: "Extends: <tls.Server>"
scopes:
  - id: http
    label: Node.js plaintext HTTP listener
    operation: http
    plane: data
    applies_when: Use node:https or inspect the proxy that terminates TLS.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: not-applicable
        note: The plain HTTP server has no TLS handshake.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: server
        capability: signatures
        status: not-applicable
        note: The plain HTTP server has no TLS certificate.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures:
        status: none
        note: The documented plaintext HTTP module has no TLS signing dependency. HTTPS is a separate module.
        source_refs:
          - key-exchange-1
    requirements: []
  - id: trace-2
    label: Node HTTPS server
    operation: tls
    plane: data
    applies_when: Connections accepted by node:https Server.
    roles:
      - server
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: server
        capability: key_exchange
        group: transport
        target: runtime/nodejs
        version_constraint: Node.js v26.15.0 node:tls
        applies_when: Connections accepted by node:https Server.
        feature: Node HTTPS server
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: server
        capability: signatures
        group: transport
        target: runtime/nodejs
        version_constraint: Node.js v26.15.0 node:tls
        applies_when: Connections accepted by node:https Server.
        feature: Node HTTPS server
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
---

Use node:https or inspect the proxy that terminates TLS.
