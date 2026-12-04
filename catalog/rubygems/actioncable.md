---
schema_version: 2
id: "actioncable"
name: "actioncable"
kind: "package"
ecosystem: "rubygems"
vendor: "rails"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from configured WebSocket server and client adapters."
  sources:
    - url: "https://rubygems.org/api/v1/gems/actioncable.json"
      title: "RubyGems publisher metadata for actioncable"
      published: null
      accessed: "2026-12-03"
      quote: "Structure many real-time application concerns into channels over a single WebSocket connection."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from configured WebSocket server and client adapters."
  sources:
    - url: "https://rubygems.org/api/v1/gems/actioncable.json"
      title: "RubyGems publisher metadata for actioncable"
      published: null
      accessed: "2026-12-03"
      quote: "Structure many real-time application concerns into channels over a single WebSocket connection."
summary: "Check configured WebSocket server and client adapters for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/actioncable.json
    title: RubyGems publisher metadata for actioncable
    published: null
    accessed: '2026-12-03'
    quote: Structure many real-time application concerns into channels over a single WebSocket connection.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/actioncable.json
    title: RubyGems publisher metadata for actioncable
    published: null
    accessed: '2026-12-03'
    quote: Structure many real-time application concerns into channels over a single WebSocket connection.
    id: signatures-1
scopes:
  - id: tls
    label: WebSocket transport
    operation: tls
    plane: data
    applies_when: Check configured WebSocket server and client adapters for the effective algorithms.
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
        note: Inherits from configured WebSocket server and client adapters.
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: unknown
        note: Inherits from configured WebSocket server and client adapters.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check configured WebSocket server and client adapters for the effective algorithms.
