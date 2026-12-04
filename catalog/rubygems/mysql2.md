---
schema_version: 2
id: "mysql2"
name: "mysql2"
kind: "package"
ecosystem: "rubygems"
vendor: "brianmario"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from libmysqlclient or MariaDB client and its TLS provider."
  sources:
    - url: "https://rubygems.org/api/v1/gems/mysql2.json"
      title: "RubyGems publisher metadata for mysql2"
      published: null
      accessed: "2026-12-03"
      quote: "A simple, fast Mysql library for Ruby, binding to libmysql"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from libmysqlclient or MariaDB client and its TLS provider."
  sources:
    - url: "https://rubygems.org/api/v1/gems/mysql2.json"
      title: "RubyGems publisher metadata for mysql2"
      published: null
      accessed: "2026-12-03"
      quote: "A simple, fast Mysql library for Ruby, binding to libmysql"
summary: "Check libmysqlclient or MariaDB client and its TLS provider for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/mysql2.json
    title: RubyGems publisher metadata for mysql2
    published: null
    accessed: '2026-12-03'
    quote: A simple, fast Mysql library for Ruby, binding to libmysql
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/mysql2.json
    title: RubyGems publisher metadata for mysql2
    published: null
    accessed: '2026-12-03'
    quote: A simple, fast Mysql library for Ruby, binding to libmysql
    id: signatures-1
scopes:
  - id: tls
    label: Database client TLS
    operation: tls
    plane: data
    applies_when: Check libmysqlclient or MariaDB client and its TLS provider for the effective algorithms.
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
        note: Inherits from libmysqlclient or MariaDB client and its TLS provider.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check libmysqlclient or MariaDB client and its TLS provider for the effective algorithms.
