---
schema_version: 3
description: A simple, fast Mysql library for Ruby, binding to libmysql.
description_source: https://rubygems.org/api/v1/gems/mysql2.json
latest_known_version: 0.5.7
latest_known_version_source: https://rubygems.org/api/v1/gems/mysql2.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/mysql2
id: "mysql2"
name: mysql2 (Ruby gem)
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
summary: "The mysql2 gem relies on the linked MySQL or MariaDB client library for TLS. Its provider and the database server determine the negotiated algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/mysql2.json
    title: RubyGems publisher metadata for mysql2
    published: null
    accessed: 2026-12-03
    quote: A simple, fast Mysql library for Ruby, binding to libmysql
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/mysql2.json
    title: RubyGems publisher metadata for mysql2
    published: null
    accessed: 2026-12-03
    quote: A simple, fast Mysql library for Ruby, binding to libmysql
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/brianmario/mysql2/0.5.7/README.md
    title: mysql2 TLS through MySQL native client
    published: null
    accessed: 2026-12-10
    quote: For MySQL versions 5.7.11 and higher
scopes:
  - id: tls
    label: Database client TLS
    operation: tls
    plane: data
    applies_when: The Ruby application uses mysql2 to open a TLS connection to the database.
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
  - id: trace-2
    label: mysql2 TLS through MySQL native client
    operation: tls
    plane: data
    applies_when: TLS connections when mysql2 is linked against Oracle’s OpenSSL-backed libmysqlclient.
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
        target: tool/libmysqlclient
        version_constraint: OpenSSL-based Oracle MySQL libmysqlclient
        applies_when: TLS connections when mysql2 is linked against Oracle’s OpenSSL-backed libmysqlclient.
        feature: mysql2 TLS through MySQL native client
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
        target: tool/libmysqlclient
        version_constraint: OpenSSL-based Oracle MySQL libmysqlclient
        applies_when: TLS connections when mysql2 is linked against Oracle’s OpenSSL-backed libmysqlclient.
        feature: mysql2 TLS through MySQL native client
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: rubygems/bigdecimal
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/mysql2/versions/0.5.7.json
    basis: declared
---

The mysql2 gem relies on the linked MySQL or MariaDB client library for TLS. Its provider and the database server determine the negotiated algorithms.
