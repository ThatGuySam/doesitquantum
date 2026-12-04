---
schema_version: 2
id: "pg"
name: "pg"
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
summary: "Check Node.js tls or libpq with pg-native for the effective algorithms."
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
    applies_when: Check Node.js tls or libpq with pg-native for the effective algorithms.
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
        applies_when: Check Node.js tls or libpq with pg-native for the effective algorithms.
        feature: TLS group implementation
        source_refs:
          - provider-evidence
        selection: selected
        evaluation:
          status: unresolved
          note: This is the node-postgres JavaScript client using Node TLS. The pg-native path loads libpq separately.
---

Check Node.js tls or libpq with pg-native for the effective algorithms.
