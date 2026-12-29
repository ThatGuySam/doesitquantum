---
schema_version: 3
description: Active Record maps Ruby classes to relational database tables in Rails applications.
description_source: https://raw.githubusercontent.com/rails/rails/v8.1.4.1/activerecord/README.rdoc
latest_known_version: 8.1.4.1
latest_known_version_source: https://rubygems.org/api/v1/gems/activerecord.json
latest_known_version_checked: 2026-12-25
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/activerecord
id: "activerecord"
name: "activerecord"
kind: "package"
ecosystem: "rubygems"
vendor: "rails"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The PostgreSQL adapter passes the connection parameters to PG.connect. Check the selected database driver and its TLS settings."
  sources:
    - url: "https://rubygems.org/api/v1/gems/activerecord.json"
      title: "RubyGems publisher metadata for activerecord"
      published: null
      accessed: "2026-12-03"
      quote: "Databases on Rails. Build a persistent domain model by mapping database tables to Ruby classes. Strong conventions for associations, validations, aggregations, migrations,"
    - url: "https://raw.githubusercontent.com/rails/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/postgresql_adapter.rb"
      title: "Rails 8.1.4.1 PostgreSQL adapter"
      published: null
      accessed: "2026-12-25"
      quote: "PG.connect(**conn_params)"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from configured database adapter."
  sources:
    - url: "https://rubygems.org/api/v1/gems/activerecord.json"
      title: "RubyGems publisher metadata for activerecord"
      published: null
      accessed: "2026-12-03"
      quote: "Databases on Rails. Build a persistent domain model by mapping database tables to Ruby classes. Strong conventions for associations, validations, aggregations, migrations,"
summary: "Active Record delegates TLS settings to the selected database adapter. Its PostgreSQL adapter passes connection parameters to PG.connect."
last_verified: "2026-12-25"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/activerecord.json
    title: RubyGems publisher metadata for activerecord
    published: null
    accessed: '2026-12-03'
    quote: Databases on Rails. Build a persistent domain model by mapping database tables to Ruby classes. Strong conventions for associations, validations, aggregations, migrations,
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/activerecord.json
    title: RubyGems publisher metadata for activerecord
    published: null
    accessed: '2026-12-03'
    quote: Databases on Rails. Build a persistent domain model by mapping database tables to Ruby classes. Strong conventions for associations, validations, aggregations, migrations,
    id: signatures-1
  - id: implementation
    url: https://raw.githubusercontent.com/rails/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/postgresql_adapter.rb
    title: Rails 8.1.4.1 PostgreSQL adapter
    published: null
    accessed: '2026-12-25'
    quote: "PG.connect(**conn_params)"
scopes:
  - id: tls
    label: Database client TLS
    operation: tls
    plane: data
    applies_when: The Rails application uses an Active Record adapter to open an encrypted database connection.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - implementation
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: The PostgreSQL adapter passes the connection parameters to PG.connect. Check the selected database driver and its TLS settings.
        source_refs:
          - implementation
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: rubygems/activemodel
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/activerecord/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activesupport
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/activerecord/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/timeout
    constraint: ">= 0.4.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/activerecord/versions/8.1.4.1.json
    basis: declared
---

Active Record delegates TLS settings to the selected database adapter. Its PostgreSQL adapter passes connection parameters to PG.connect.
