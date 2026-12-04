---
schema_version: 2
id: "activestorage"
name: "activestorage"
kind: "package"
ecosystem: "rubygems"
vendor: "rails"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from configured cloud storage client."
  sources:
    - url: "https://rubygems.org/api/v1/gems/activestorage.json"
      title: "RubyGems publisher metadata for activestorage"
      published: null
      accessed: "2026-12-03"
      quote: "Attach cloud and local files in Rails applications."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from configured cloud storage client."
  sources:
    - url: "https://rubygems.org/api/v1/gems/activestorage.json"
      title: "RubyGems publisher metadata for activestorage"
      published: null
      accessed: "2026-12-03"
      quote: "Attach cloud and local files in Rails applications."
summary: "Check configured cloud storage client for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/activestorage.json
    title: RubyGems publisher metadata for activestorage
    published: null
    accessed: '2026-12-03'
    quote: Attach cloud and local files in Rails applications.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/activestorage.json
    title: RubyGems publisher metadata for activestorage
    published: null
    accessed: '2026-12-03'
    quote: Attach cloud and local files in Rails applications.
    id: signatures-1
scopes:
  - id: tls
    label: Configured cloud storage transport
    operation: tls
    plane: data
    applies_when: Check configured cloud storage client for the effective algorithms.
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
        note: Inherits from configured cloud storage client.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check configured cloud storage client for the effective algorithms.
