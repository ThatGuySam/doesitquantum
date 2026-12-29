---
schema_version: 3
description: Send RPCs from Ruby using GRPC.
description_source: https://rubygems.org/api/v1/gems/grpc.json
latest_known_version: 1.86.0
latest_known_version_source: https://rubygems.org/api/v1/gems/grpc.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/grpc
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
summary: "The Ruby gRPC gem uses the gRPC C core. Its TLS provider and endpoint configuration determine the negotiated algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/grpc.json
    title: RubyGems publisher metadata for grpc
    published: null
    accessed: 2026-12-03
    quote: Send RPCs from Ruby using GRPC
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/grpc.json
    title: RubyGems publisher metadata for grpc
    published: null
    accessed: 2026-12-03
    quote: Send RPCs from Ruby using GRPC
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/grpc/grpc/v1.86.0/src/ruby/ext/grpc/extconf.rb
    title: Ruby gRPC native TLS provider
    published: null
    accessed: 2026-12-10
    quote: Building internal gRPC into
scopes:
  - id: tls
    label: gRPC TLS endpoint
    operation: tls
    plane: data
    applies_when: A Ruby gRPC client or server configures a TLS connection through the C core.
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
  - id: trace-2
    label: Ruby gRPC native TLS provider
    operation: tls
    plane: data
    applies_when: TLS in Ruby gRPC when the native extension is built by the upstream gRPC C-core build target.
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
        target: tool/grpc-core
        version_constraint: Native gRPC C-core built from v1.86.0
        applies_when: TLS in Ruby gRPC when the native extension is built by the upstream gRPC C-core build target.
        feature: Ruby gRPC native TLS provider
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
        target: tool/grpc-core
        version_constraint: Native gRPC C-core built from v1.86.0
        applies_when: TLS in Ruby gRPC when the native extension is built by the upstream gRPC C-core build target.
        feature: Ruby gRPC native TLS provider
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: rubygems/google-protobuf
    constraint: ">= 3.25, < 5.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/grpc/versions/1.86.0.json
    basis: declared
  - target: rubygems/googleapis-common-protos-types
    constraint: ~> 1.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/grpc/versions/1.86.0.json
    basis: declared
---

The Ruby gRPC gem uses the gRPC C core. Its TLS provider and endpoint configuration determine the negotiated algorithms.
