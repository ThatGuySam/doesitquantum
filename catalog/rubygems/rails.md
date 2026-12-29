---
schema_version: 3
description: Ruby on Rails is a full-stack web framework optimized for programmer happiness and sustainable productivity.
description_source: https://rubygems.org/api/v1/gems/rails.json
latest_known_version: 8.1.4.1
latest_known_version_source: https://rubygems.org/api/v1/gems/rails.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/rails
id: "rails"
name: "rails"
kind: "package"
ecosystem: "rubygems"
vendor: "rails"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from configured Rails components and their transports."
  sources:
    - url: "https://rubygems.org/api/v1/gems/rails.json"
      title: "RubyGems publisher metadata for rails"
      published: null
      accessed: "2026-12-03"
      quote: "Ruby on Rails is a full-stack web framework optimized for programmer happiness and sustainable productivity. It encourages beautiful code by favoring convention"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from configured Rails components and their transports."
  sources:
    - url: "https://rubygems.org/api/v1/gems/rails.json"
      title: "RubyGems publisher metadata for rails"
      published: null
      accessed: "2026-12-03"
      quote: "Ruby on Rails is a full-stack web framework optimized for programmer happiness and sustainable productivity. It encourages beautiful code by favoring convention"
summary: "For Rails applications that serve HTTPS, the configured application server and its TLS provider determine handshake algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/rails.json
    title: RubyGems publisher metadata for rails
    published: null
    accessed: '2026-12-03'
    quote: Ruby on Rails is a full-stack web framework optimized for programmer happiness and sustainable productivity. It encourages beautiful code by favoring convention
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/rails.json
    title: RubyGems publisher metadata for rails
    published: null
    accessed: '2026-12-03'
    quote: Ruby on Rails is a full-stack web framework optimized for programmer happiness and sustainable productivity. It encourages beautiful code by favoring convention
    id: signatures-1
scopes:
  - id: tls
    label: Rails HTTPS application server
    operation: tls
    plane: data
    applies_when: The Rails application server accepts incoming HTTPS connections.
    roles:
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: server
        capability: key_exchange
        status: unknown
        note: Inherits from configured Rails components and their transports.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: rubygems/actioncable
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rails/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/actionmailbox
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rails/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/actionmailer
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rails/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/actionpack
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rails/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/actiontext
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rails/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/actionview
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rails/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activejob
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rails/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activemodel
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rails/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activerecord
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rails/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activestorage
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rails/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activesupport
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rails/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/bundler
    constraint: ">= 1.15.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rails/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/railties
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rails/versions/8.1.4.1.json
    basis: declared
---

For Rails applications that serve HTTPS, the configured application server and its TLS provider determine handshake algorithms.
