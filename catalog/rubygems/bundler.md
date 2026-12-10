---
schema_version: 3
description: Bundler manages the Ruby gem dependencies for an application.
description_source: https://rubygems.org/api/v1/gems/bundler.json
latest_known_version: 4.1.2
latest_known_version_source: https://rubygems.org/api/v1/gems/bundler.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/bundler
id: "bundler"
name: "bundler"
kind: "package"
ecosystem: "rubygems"
vendor: "ruby"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from RubyGems and Ruby OpenSSL for network access."
  sources:
    - url: "https://rubygems.org/api/v1/gems/bundler.json"
      title: "RubyGems publisher metadata for bundler"
      published: null
      accessed: "2026-12-03"
      quote: "Bundler manages an application's dependencies through its entire life, across many machines, systematically and repeatably"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from RubyGems gem-signature policy and Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/bundler.json"
      title: "RubyGems publisher metadata for bundler"
      published: null
      accessed: "2026-12-03"
      quote: "Bundler manages an application's dependencies through its entire life, across many machines, systematically and repeatably"
summary: "Check RubyGems and Ruby OpenSSL for network access for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/bundler.json
    title: RubyGems publisher metadata for bundler
    published: null
    accessed: '2026-12-03'
    quote: Bundler manages an application's dependencies through its entire life, across many machines, systematically and repeatably
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/bundler.json
    title: RubyGems publisher metadata for bundler
    published: null
    accessed: '2026-12-03'
    quote: Bundler manages an application's dependencies through its entire life, across many machines, systematically and repeatably
    id: signatures-1
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: Check RubyGems and Ruby OpenSSL for network access for the effective algorithms.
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
        note: Inherits from RubyGems and Ruby OpenSSL for network access.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies: []
---

Check RubyGems and Ruby OpenSSL for network access for the effective algorithms.
