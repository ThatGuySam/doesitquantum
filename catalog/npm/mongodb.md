---
schema_version: 2
id: "mongodb"
name: "mongodb"
kind: "package"
ecosystem: "npm"
vendor: "mongodb"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls or a separately configured client-side encryption backend."
  sources:
    - url: "https://registry.npmjs.org/mongodb/latest"
      title: "npm publisher metadata for mongodb"
      published: null
      accessed: "2026-12-03"
      quote: "The official MongoDB driver for Node.js"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls."
  sources:
    - url: "https://registry.npmjs.org/mongodb/latest"
      title: "npm publisher metadata for mongodb"
      published: null
      accessed: "2026-12-03"
      quote: "The official MongoDB driver for Node.js"
summary: "Check Node.js tls or a separately configured client-side encryption backend for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://registry.npmjs.org/mongodb/latest
    title: npm publisher metadata for mongodb
    published: null
    accessed: '2026-12-03'
    quote: The official MongoDB driver for Node.js
    id: key-exchange-1
  - url: https://registry.npmjs.org/mongodb/latest
    title: npm publisher metadata for mongodb
    published: null
    accessed: '2026-12-03'
    quote: The official MongoDB driver for Node.js
    id: signatures-1
scopes:
  - id: tls
    label: Database client TLS
    operation: tls
    plane: data
    applies_when: Check Node.js tls or a separately configured client-side encryption backend for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Node.js tls or a separately configured client-side encryption backend.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check Node.js tls or a separately configured client-side encryption backend for the effective algorithms.
