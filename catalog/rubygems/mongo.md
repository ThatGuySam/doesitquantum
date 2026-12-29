---
schema_version: 3
description: A pure-Ruby driver for connecting to, querying, and manipulating MongoDB databases.
description_source: https://rubygems.org/api/v1/gems/mongo.json
latest_known_version: 2.26.2
latest_known_version_source: https://rubygems.org/api/v1/gems/mongo.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/mongo
id: "mongo"
name: "mongo"
kind: "package"
ecosystem: "rubygems"
vendor: "mongodb"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL or configured client-side encryption backend."
  sources:
    - url: "https://rubygems.org/api/v1/gems/mongo.json"
      title: "RubyGems publisher metadata for mongo"
      published: null
      accessed: "2026-12-03"
      quote: "A pure-Ruby driver for connecting to, querying, and manipulating MongoDB databases. Officially developed and supported by MongoDB, with love for the Ruby"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/mongo.json"
      title: "RubyGems publisher metadata for mongo"
      published: null
      accessed: "2026-12-03"
      quote: "A pure-Ruby driver for connecting to, querying, and manipulating MongoDB databases. Officially developed and supported by MongoDB, with love for the Ruby"
summary: "The MongoDB Ruby driver can use Ruby OpenSSL for TLS connections. Client-side encryption depends on its own configured backend."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/mongo.json
    title: RubyGems publisher metadata for mongo
    published: null
    accessed: 2026-12-03
    quote: A pure-Ruby driver for connecting to, querying, and manipulating MongoDB databases. Officially developed and supported by MongoDB, with love for the Ruby
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/mongo.json
    title: RubyGems publisher metadata for mongo
    published: null
    accessed: 2026-12-03
    quote: A pure-Ruby driver for connecting to, querying, and manipulating MongoDB databases. Officially developed and supported by MongoDB, with love for the Ruby
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/mongodb/mongo-ruby-driver/v2.26.2/lib/mongo/socket/ssl.rb
    title: Ruby MongoDB TLS transport
    published: null
    accessed: 2026-12-10
    quote: OpenSSL::SSL::SSLSocket.new
scopes:
  - id: tls
    label: Database client TLS
    operation: tls
    plane: data
    applies_when: The driver connects to MongoDB over TLS using Ruby OpenSSL.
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
        note: Inherits from Ruby OpenSSL or configured client-side encryption backend.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Ruby MongoDB TLS transport
    operation: tls
    plane: data
    applies_when: MongoDB connections with TLS enabled and the Ruby driver SSL socket.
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
        version_constraint: Provider used by the cited implementation
        applies_when: MongoDB connections with TLS enabled and the Ruby driver SSL socket.
        feature: Ruby MongoDB TLS transport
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
        version_constraint: Provider used by the cited implementation
        applies_when: MongoDB connections with TLS enabled and the Ruby driver SSL socket.
        feature: Ruby MongoDB TLS transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: rubygems/base64
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/mongo/versions/2.26.2.json
    basis: declared
  - target: rubygems/bson
    constraint: ">= 4.14.1, < 6.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/mongo/versions/2.26.2.json
    basis: declared
---

The MongoDB Ruby driver can use Ruby OpenSSL for TLS connections. Client-side encryption depends on its own configured backend.
