---
schema_version: 2
id: "grpc"
name: "grpc"
kind: "package"
ecosystem: "rubygems"
vendor: "grpc"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from gRPC C-core TLS provider."
  sources:
    - url: "https://rubygems.org/api/v1/gems/grpc.json"
      title: "RubyGems publisher metadata for grpc"
      published: null
      accessed: "2026-12-03"
      quote: "Send RPCs from Ruby using GRPC"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from gRPC C-core TLS provider."
  sources:
    - url: "https://rubygems.org/api/v1/gems/grpc.json"
      title: "RubyGems publisher metadata for grpc"
      published: null
      accessed: "2026-12-03"
      quote: "Send RPCs from Ruby using GRPC"
summary: "Check gRPC C-core TLS provider for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/grpc.json
    title: RubyGems publisher metadata for grpc
    published: null
    accessed: '2026-12-03'
    quote: Send RPCs from Ruby using GRPC
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/grpc.json
    title: RubyGems publisher metadata for grpc
    published: null
    accessed: '2026-12-03'
    quote: Send RPCs from Ruby using GRPC
    id: signatures-1
scopes:
  - id: tls
    label: gRPC TLS endpoint
    operation: tls
    plane: data
    applies_when: Check gRPC C-core TLS provider for the effective algorithms.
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
        note: Inherits from gRPC C-core TLS provider.
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: unknown
        note: Inherits from gRPC C-core TLS provider.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check gRPC C-core TLS provider for the effective algorithms.
