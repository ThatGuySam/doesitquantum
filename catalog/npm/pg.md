---
schema_version: 3
description: PostgreSQL client - pure javascript and libpq with the same API.
description_source: https://registry.npmjs.org/pg/latest
latest_known_version: 8.23.1
latest_known_version_source: https://registry.npmjs.org/pg/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/pg
id: "pg"
name: pg (npm)
kind: "package"
ecosystem: "npm"
vendor: "brianc"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls or libpq with pg-native."
  sources:
    - url: "https://registry.npmjs.org/pg/latest"
      title: "npm publisher metadata for pg"
      published: null
      accessed: "2026-12-03"
      quote: "PostgreSQL client - pure javascript & libpq with the same API"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls or libpq with pg-native."
  sources:
    - url: "https://registry.npmjs.org/pg/latest"
      title: "npm publisher metadata for pg"
      published: null
      accessed: "2026-12-03"
      quote: "PostgreSQL client - pure javascript & libpq with the same API"
summary: "The JavaScript pg client passes TLS options to Node.js. Connections through pg-native use libpq and its TLS provider."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://registry.npmjs.org/pg/latest
    title: npm publisher metadata for pg
    published: null
    accessed: '2026-12-03'
    quote: PostgreSQL client - pure javascript & libpq with the same API
    id: key-exchange-1
  - url: https://registry.npmjs.org/pg/latest
    title: npm publisher metadata for pg
    published: null
    accessed: '2026-12-03'
    quote: PostgreSQL client - pure javascript & libpq with the same API
    id: signatures-1
  - id: provider-evidence
    url: https://node-postgres.com/features/ssl
    title: node-postgres TLS configuration
    published: null
    accessed: '2026-12-03'
    quote: it will be passed to the constructor for the node TLSSocket.
scopes:
  - id: tls
    label: Database client TLS
    operation: tls
    plane: data
    applies_when: The application opens a PostgreSQL connection over TLS.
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
        note: This is the node-postgres JavaScript client using Node TLS. The pg-native path loads libpq separately.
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
        applies_when: The JavaScript client uses Node.js TLS for the PostgreSQL connection.
        feature: TLS group implementation
        source_refs:
          - provider-evidence
        selection: selected
        evaluation:
          status: unresolved
          note: This is the node-postgres JavaScript client using Node TLS. The pg-native path loads libpq separately.
dependencies:
  - target: npm/pg-cloudflare
    constraint: ^1.4.1
    usage: possible
    source: https://registry.npmjs.org/pg/8.23.1
    basis: declared
  - target: npm/pg-connection-string
    constraint: ^2.14.1
    usage: runtime
    source: https://registry.npmjs.org/pg/8.23.1
    basis: declared
  - target: npm/pg-native
    constraint: ">=3.0.1"
    usage: possible
    source: https://registry.npmjs.org/pg/8.23.1
    basis: declared
  - target: npm/pg-pool
    constraint: ^3.14.0
    usage: runtime
    source: https://registry.npmjs.org/pg/8.23.1
    basis: declared
  - target: npm/pg-protocol
    constraint: ^1.16.1
    usage: runtime
    source: https://registry.npmjs.org/pg/8.23.1
    basis: declared
  - target: npm/pg-types
    constraint: 2.2.0
    usage: runtime
    source: https://registry.npmjs.org/pg/8.23.1
    basis: declared
  - target: npm/pgpass
    constraint: 1.0.5
    usage: runtime
    source: https://registry.npmjs.org/pg/8.23.1
    basis: declared
---

The JavaScript pg client passes TLS options to Node.js. Connections through pg-native use libpq and its TLS provider.
