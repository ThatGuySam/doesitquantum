---
schema_version: 3
description: ioredis is a Redis client library for Node.js.
description_source: https://registry.npmjs.org/ioredis/latest
latest_known_version: 6.2.0
latest_known_version_source: https://registry.npmjs.org/ioredis/latest
latest_known_version_checked: 2026-12-15
status_changed: 2026-12-11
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
  status: pq-opt-in
  since_version: null
  algorithm: X25519MLKEM768
  note: Enable the ioredis TLS connection and use official Node.js 22.20 or an equivalent OpenSSL 3.5+ build. A compatible Redis TLS 1.3 endpoint can negotiate X25519MLKEM768.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/redis/ioredis/v6.1.1/lib/connectors/StandaloneConnector.ts
      title: raw.githubusercontent.com · connectors/StandaloneConnector.ts
      published: null
      accessed: 2026-12-11
      quote: import { connect as createTLSConnection, ConnectionOptions } from "tls";
    - id: search-20261210-key-exchange-2
      url: https://raw.githubusercontent.com/redis/ioredis/v6.1.1/lib/connectors/StandaloneConnector.ts
      title: raw.githubusercontent.com · connectors/StandaloneConnector.ts
      published: null
      accessed: 2026-12-11
      quote: Object.assign(connectionOptions, options.tls);
    - id: search-20261210-key-exchange-3
      url: https://nodejs.org/en/blog/release/v22.20.0
      title: nodejs.org · release/v22.20.0
      published: null
      accessed: 2026-12-11
      quote: Node.js now bundles OpenSSL 3.5.2.
    - id: search-20261210-key-exchange-4
      url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md
      title: raw.githubusercontent.com · openssl-3.5.0/NEWS.md
      published: null
      accessed: 2026-12-11
      quote: The default TLS keyshares have been changed to offer X25519MLKEM768
  requires:
    - setting
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ioredis hands configured secure connections to Node TLS. The actual Node/OpenSSL build and Redis endpoint's certificate hierarchy and TLS signature policy remain deployment-specific.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/redis/ioredis/v6.1.1/lib/connectors/StandaloneConnector.ts
      title: raw.githubusercontent.com · connectors/StandaloneConnector.ts
      published: null
      accessed: 2026-12-11
      quote: import { connect as createTLSConnection, ConnectionOptions } from "tls";
    - id: search-20261210-signatures-2
      url: https://raw.githubusercontent.com/redis/ioredis/v6.1.1/lib/connectors/StandaloneConnector.ts
      title: raw.githubusercontent.com · connectors/StandaloneConnector.ts
      published: null
      accessed: 2026-12-11
      quote: Object.assign(connectionOptions, options.tls);
summary: ioredis can negotiate hybrid TLS with TLS enabled, a compatible Redis server and a Node build using OpenSSL 3.5+.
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
    applies_when: ioredis can negotiate hybrid TLS with TLS enabled, a compatible Redis server and a Node build using OpenSSL 3.5+.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Enable the ioredis TLS connection and use official Node.js 22.20 or an equivalent OpenSSL 3.5+ build. A compatible Redis TLS 1.3 endpoint can negotiate X25519MLKEM768.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
          - search-20261210-key-exchange-4
      - role: client
        capability: signatures
        status: unknown
        note: ioredis hands configured secure connections to Node TLS. The actual Node/OpenSSL build and Redis endpoint's certificate hierarchy and TLS signature policy remain deployment-specific.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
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

ioredis can negotiate hybrid TLS with TLS enabled, a compatible Redis server and a Node build using OpenSSL 3.5+.
