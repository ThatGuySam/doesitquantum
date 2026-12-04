---
schema_version: 2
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
summary: "Check configured Rails components and their transports for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/rails.json
    title: RubyGems publisher metadata for rails
    published: null
    accessed: '2026-12-03'
    quote: Ruby on Rails is a full-stack web framework optimized for programmer happiness and sustainable productivity. It encourages beautiful code by
      favoring convention
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/rails.json
    title: RubyGems publisher metadata for rails
    published: null
    accessed: '2026-12-03'
    quote: Ruby on Rails is a full-stack web framework optimized for programmer happiness and sustainable productivity. It encourages beautiful code by
      favoring convention
    id: signatures-1
scopes:
  - id: tls
    label: Rails HTTPS application server
    operation: tls
    plane: data
    applies_when: Check configured Rails components and their transports for the effective algorithms.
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
---

Check configured Rails components and their transports for the effective algorithms.
