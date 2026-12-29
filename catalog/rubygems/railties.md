---
schema_version: 3
description: "Rails internals: application bootup, plugins, generators, and rake tasks."
description_source: https://rubygems.org/api/v1/gems/railties.json
latest_known_version: 8.1.4.1
latest_known_version_source: https://rubygems.org/api/v1/gems/railties.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/railties
id: "railties"
name: "railties"
kind: "package"
ecosystem: "rubygems"
vendor: "rails"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Rails HTTP or DB component and runtime configured by the app."
  sources:
    - url: "https://rubygems.org/api/v1/gems/railties.json"
      title: "RubyGems publisher metadata for railties"
      published: null
      accessed: "2026-12-03"
      quote: "Rails internals: application bootup, plugins, generators, and rake tasks."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Rails HTTP or DB component and runtime configured by the app."
  sources:
    - url: "https://rubygems.org/api/v1/gems/railties.json"
      title: "RubyGems publisher metadata for railties"
      published: null
      accessed: "2026-12-03"
      quote: "Rails internals: application bootup, plugins, generators, and rake tasks."
summary: "Railties integrates Rails components. TLS settings depend on the HTTP server, HTTP client or database driver selected by the application."
last_verified: "2026-12-23"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/railties.json
    title: RubyGems publisher metadata for railties
    published: null
    accessed: '2026-12-03'
    quote: 'Rails internals: application bootup, plugins, generators, and rake tasks.'
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/railties.json
    title: RubyGems publisher metadata for railties
    published: null
    accessed: '2026-12-03'
    quote: 'Rails internals: application bootup, plugins, generators, and rake tasks.'
    id: signatures-1
scopes:
  - id: tls
    label: Rails integration TLS
    operation: tls
    plane: data
    applies_when: A Rails component handles HTTPS or opens a TLS connection to a database.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Rails HTTP or DB component and runtime configured by the app.
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: unknown
        note: Inherits from Rails HTTP or DB component and runtime configured by the app.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: rubygems/actionpack
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/railties/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activesupport
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/railties/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/irb
    constraint: ~> 1.13
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/railties/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/rackup
    constraint: ">= 1.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/railties/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/rake
    constraint: ">= 12.2"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/railties/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/thor
    constraint: ~> 1.0, >= 1.2.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/railties/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/tsort
    constraint: ">= 0.2"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/railties/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/zeitwerk
    constraint: ~> 2.6
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/railties/versions/8.1.4.1.json
    basis: declared
---

Railties integrates Rails components. TLS settings depend on the HTTP server, HTTP client or database driver selected by the application.

The Rails server command defines its server as `class Server < Rackup::Server` ([Railties 8.1.4.1 server command](https://raw.githubusercontent.com/rails/rails/v8.1.4.1/railties/lib/rails/commands/server/server_command.rb), accessed 2026-12-23).
