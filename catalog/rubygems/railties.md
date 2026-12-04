---
schema_version: 2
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
summary: "Check Rails HTTP or DB component and runtime configured by the app for the effective algorithms."
last_verified: "2026-12-03"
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
    applies_when: Check Rails HTTP or DB component and runtime configured by the app for the effective algorithms.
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
---

Check Rails HTTP or DB component and runtime configured by the app for the effective algorithms.
