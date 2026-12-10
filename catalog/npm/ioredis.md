---
schema_version: 3
description: ioredis is a Redis client library for Node.js.
description_source: https://registry.npmjs.org/ioredis/latest
latest_known_version: 6.1.1
latest_known_version_source: https://registry.npmjs.org/ioredis/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/ioredis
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
  - id: provider-evidence
    url: https://raw.githubusercontent.com/redis/ioredis/main/lib/connectors/StandaloneConnector.ts
    title: ioredis TLS connector
    published: null
    accessed: '2026-12-03'
    quote: this.stream = createTLSConnection(connectionOptions);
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
        status: needs-info
        note: The configured ioredis TLS connection uses Node TLS. The installed Node build and settings determine the offer.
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
        applies_when: Check Node.js tls for the effective algorithms.
        feature: TLS group implementation
        source_refs:
          - provider-evidence
        selection: selected
        evaluation:
          status: unresolved
          note: The configured ioredis TLS connection uses Node TLS. The installed Node build and settings determine the offer.
dependencies:
  - target: npm/@ioredis/commands
    constraint: 2.4.0
    usage: runtime
    source: https://registry.npmjs.org/ioredis/6.1.1
    basis: declared
  - target: npm/debug
    constraint: 4.4.3
    usage: runtime
    source: https://registry.npmjs.org/ioredis/6.1.1
    basis: declared
  - target: npm/denque
    constraint: 2.1.0
    usage: runtime
    source: https://registry.npmjs.org/ioredis/6.1.1
    basis: declared
  - target: npm/redis-errors
    constraint: 1.2.0
    usage: runtime
    source: https://registry.npmjs.org/ioredis/6.1.1
    basis: declared
  - target: npm/standard-as-callback
    constraint: 2.1.0
    usage: runtime
    source: https://registry.npmjs.org/ioredis/6.1.1
    basis: declared
---

Check Node.js tls for the effective algorithms.
