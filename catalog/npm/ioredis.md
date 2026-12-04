---
schema_version: 2
id: "ioredis"
name: "ioredis"
kind: "package"
ecosystem: "npm"
vendor: "redis"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls."
  sources:
    - url: "https://raw.githubusercontent.com/redis/ioredis/main/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "tls: {}"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls."
  sources:
    - url: "https://raw.githubusercontent.com/redis/ioredis/main/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "tls: {}"
summary: "Check Node.js tls for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/redis/ioredis/main/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: 'tls: {}'
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/redis/ioredis/main/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: 'tls: {}'
    id: signatures-1
scopes:
  - id: tls
    label: Database client TLS
    operation: tls
    plane: data
    applies_when: Check Node.js tls for the effective algorithms.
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
        note: Inherits from Node.js tls.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check Node.js tls for the effective algorithms.
