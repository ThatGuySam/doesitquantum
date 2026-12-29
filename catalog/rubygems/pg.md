---
schema_version: 3
description: Pg is the Ruby interface to the PostgreSQL RDBMS.
description_source: https://rubygems.org/api/v1/gems/pg.json
latest_known_version: 1.7.1
latest_known_version_source: https://rubygems.org/api/v1/gems/pg.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/pg
id: "pg"
name: pg (Ruby gem)
kind: "package"
ecosystem: "rubygems"
vendor: "ged"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from libpq and its TLS provider."
  sources:
    - url: "https://rubygems.org/api/v1/gems/pg.json"
      title: "RubyGems publisher metadata for pg"
      published: null
      accessed: "2026-12-03"
      quote: "Pg is the Ruby interface to the PostgreSQL RDBMS. It works with PostgreSQL 10 and later."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from libpq and its TLS provider."
  sources:
    - url: "https://rubygems.org/api/v1/gems/pg.json"
      title: "RubyGems publisher metadata for pg"
      published: null
      accessed: "2026-12-03"
      quote: "Pg is the Ruby interface to the PostgreSQL RDBMS. It works with PostgreSQL 10 and later."
summary: "The Ruby pg gem uses libpq for PostgreSQL connections. TLS algorithms depend on that library’s provider and the database server."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/pg.json
    title: RubyGems publisher metadata for pg
    published: null
    accessed: 2026-12-03
    quote: Pg is the Ruby interface to the PostgreSQL RDBMS. It works with PostgreSQL 10 and later.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/pg.json
    title: RubyGems publisher metadata for pg
    published: null
    accessed: 2026-12-03
    quote: Pg is the Ruby interface to the PostgreSQL RDBMS. It works with PostgreSQL 10 and later.
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/ged/ruby-pg/master/README.md
    title: Ruby pg database client
    published: null
    accessed: 2026-12-10
    quote: They have libpq builtin.
scopes:
  - id: tls
    label: Database client TLS
    operation: tls
    plane: data
    applies_when: The application connects to PostgreSQL over TLS through the pg gem.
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
        note: Inherits from libpq and its TLS provider.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Ruby pg database client
    operation: tls
    plane: data
    applies_when: TLS database connections using ruby-pg with a TLS-capable libpq.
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
        target: tool/libpq
        version_constraint: Bundled or system libpq selected by the gem installation
        applies_when: TLS database connections using ruby-pg with a TLS-capable libpq.
        feature: Ruby pg database client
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
        target: tool/libpq
        version_constraint: Bundled or system libpq selected by the gem installation
        applies_when: TLS database connections using ruby-pg with a TLS-capable libpq.
        feature: Ruby pg database client
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies: []
---

The Ruby pg gem uses libpq for PostgreSQL connections. TLS algorithms depend on that library’s provider and the database server.
