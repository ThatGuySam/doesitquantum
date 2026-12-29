---
schema_version: 3
description: Bundler manages the Ruby gem dependencies for an application.
description_source: https://rubygems.org/api/v1/gems/bundler.json
latest_known_version: 4.1.4
latest_known_version_source: https://rubygems.org/api/v1/gems/bundler.json
latest_known_version_checked: 2026-12-23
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
summary: "Bundler relies on RubyGems and Ruby OpenSSL for HTTPS downloads. Gem signature checks depend on the RubyGems verification policy."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/bundler.json
    title: RubyGems publisher metadata for bundler
    published: null
    accessed: 2026-12-03
    quote: Bundler manages an application's dependencies through its entire life, across many machines, systematically and repeatably
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/bundler.json
    title: RubyGems publisher metadata for bundler
    published: null
    accessed: 2026-12-03
    quote: Bundler manages an application's dependencies through its entire life, across many machines, systematically and repeatably
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/ruby/rubygems/master/lib/bundler/fetcher.rb
    title: Bundler remote gem downloads
    published: null
    accessed: 2026-12-10
    quote: require "openssl"
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: Bundler connects to a gem source over HTTPS.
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
  - id: trace-2
    label: Bundler remote gem downloads
    operation: tls
    plane: data
    applies_when: HTTPS requests from Bundler’s default gem fetcher.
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
        target: rubygems/openssl
        version_constraint: Bundler’s Ruby HTTP transport and installed OpenSSL
        applies_when: HTTPS requests from Bundler’s default gem fetcher.
        feature: Bundler remote gem downloads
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
        target: rubygems/openssl
        version_constraint: Bundler’s Ruby HTTP transport and installed OpenSSL
        applies_when: HTTPS requests from Bundler’s default gem fetcher.
        feature: Bundler remote gem downloads
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies: []
---

Bundler relies on RubyGems and Ruby OpenSSL for HTTPS downloads. Gem signature checks depend on the RubyGems verification policy.
