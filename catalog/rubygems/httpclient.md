---
schema_version: 3
description: Gives something like the functionality of libwww-perl (LWP) in Ruby.
description_source: https://rubygems.org/api/v1/gems/httpclient.json
latest_known_version: 2.11.0
latest_known_version_source: https://rubygems.org/api/v1/gems/httpclient.json
latest_known_version_checked: 2026-12-20
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/httpclient
id: "httpclient"
name: "httpclient"
kind: "package"
ecosystem: "rubygems"
vendor: "nahi"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/httpclient.json"
      title: "RubyGems publisher metadata for httpclient"
      published: null
      accessed: "2026-12-03"
      quote: "gives something like the functionality of libwww-perl (LWP) in Ruby"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/httpclient.json"
      title: "RubyGems publisher metadata for httpclient"
      published: null
      accessed: "2026-12-03"
      quote: "gives something like the functionality of libwww-perl (LWP) in Ruby"
summary: "HTTPClient creates a Ruby OpenSSL socket for HTTPS. The SSL context and server determine the negotiated algorithms."
last_verified: "2026-12-20"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/httpclient.json
    title: RubyGems publisher metadata for httpclient
    published: null
    accessed: 2026-12-03
    quote: gives something like the functionality of libwww-perl (LWP) in Ruby
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/httpclient.json
    title: RubyGems publisher metadata for httpclient
    published: null
    accessed: 2026-12-03
    quote: gives something like the functionality of libwww-perl (LWP) in Ruby
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/nahi/httpclient/v2.11.0/lib/httpclient/ssl_socket.rb
    title: Ruby HTTPClient TLS transport in 2.11.0
    published: null
    accessed: 2026-12-20
    quote: OpenSSL::SSL::SSLSocket.new(socket, ctx)
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: The HTTPClient gem opens an HTTPS connection using Ruby OpenSSL.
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
        note: Inherits from Ruby OpenSSL.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Ruby HTTPClient TLS transport
    operation: tls
    plane: data
    applies_when: HTTPS using HTTPClient’s SSL socket.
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
        applies_when: HTTPS using HTTPClient’s SSL socket.
        feature: Ruby HTTPClient TLS transport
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
        applies_when: HTTPS using HTTPClient’s SSL socket.
        feature: Ruby HTTPClient TLS transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: rubygems/mutex_m
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/httpclient/versions/2.11.0.json
    basis: declared
---

HTTPClient creates a Ruby OpenSSL socket for HTTPS. The SSL context and server determine the negotiated algorithms.
