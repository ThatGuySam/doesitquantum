---
schema_version: 3
description: An HTTP/1.1 client, written from scratch for Node.js.
description_source: https://registry.npmjs.org/undici/latest
latest_known_version: 8.14.1
latest_known_version_source: https://registry.npmjs.org/undici/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/undici
id: "undici"
name: "undici"
kind: "package"
ecosystem: "npm"
vendor: "nodejs"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls."
  sources:
    - url: "https://raw.githubusercontent.com/nodejs/undici/v8.14.1/lib/core/connect.js"
      title: "raw.githubusercontent.com · connect.js"
      published: null
      accessed: "2026-12-08"
      quote: "socket = tls.connect("
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls."
  sources:
    - url: "https://raw.githubusercontent.com/nodejs/undici/v8.14.1/lib/core/connect.js"
      title: "raw.githubusercontent.com · connect.js"
      published: null
      accessed: "2026-12-08"
      quote: "socket = tls.connect("
summary: "Check Node.js tls for the effective algorithms."
last_verified: "2026-12-08"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/nodejs/undici/v8.14.1/lib/core/connect.js
    title: raw.githubusercontent.com · connect.js
    published: null
    accessed: '2026-12-08'
    quote: socket = tls.connect(
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/nodejs/undici/v8.14.1/lib/core/connect.js
    title: raw.githubusercontent.com · connect.js
    published: null
    accessed: '2026-12-08'
    quote: socket = tls.connect(
    id: signatures-1
  - id: node-tls
    url: https://nodejs.org/download/release/latest-v22.x/docs/api/tls.html
    title: Node.js TLS module
    quote: is built on top of OpenSSL
    published: null
    accessed: '2026-12-03'
  - id: undici-connector
    url: https://undici.nodejs.org/api/Connector
    title: Undici connector
    quote: "It opens a net.Socket for http: targets or a tls.TLSSocket for https: targets"
    published: null
    accessed: '2026-12-08'
scopes:
  - id: tls
    label: Undici outbound HTTPS
    operation: tls
    plane: data
    applies_when: Check Node.js tls for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - node-tls
      - undici-connector
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Node.js tls.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: nodejs
        target: runtime/nodejs
        version_constraint: Node.js runtime used by the installed Undici
        applies_when: Check Node.js tls for the effective algorithms.
        feature: Node TLS connector for HTTPS
        source_refs:
          - undici-connector
          - node-tls
        selection: selected
        evaluation:
          status: unresolved
          note: The stock connector selects Node TLS. Custom connectors and different Node builds change the provider.
dependencies: []
---

Check Node.js tls for the effective algorithms.
