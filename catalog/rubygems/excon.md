---
schema_version: 3
description: EXtended http(s) CONnections.
description_source: https://rubygems.org/api/v1/gems/excon.json
latest_known_version: 1.26.0
latest_known_version_source: https://rubygems.org/api/v1/gems/excon.json
latest_known_version_checked: 2027-01-02
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/excon
id: "excon"
name: "excon"
kind: "package"
ecosystem: "rubygems"
vendor: "excon"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/excon.json"
      title: "RubyGems publisher metadata for excon"
      published: null
      accessed: "2026-12-03"
      quote: "EXtended http(s) CONnections"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/excon.json"
      title: "RubyGems publisher metadata for excon"
      published: null
      accessed: "2026-12-03"
      quote: "EXtended http(s) CONnections"
summary: "Excon wraps HTTPS connections in a Ruby OpenSSL socket. The SSL context and server determine the negotiated algorithms."
last_verified: "2026-12-24"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/excon.json
    title: RubyGems publisher metadata for excon
    published: null
    accessed: 2026-12-03
    quote: EXtended http(s) CONnections
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/excon.json
    title: RubyGems publisher metadata for excon
    published: null
    accessed: 2026-12-03
    quote: EXtended http(s) CONnections
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/excon/excon/v1.24.0/lib/excon/ssl_socket.rb
    title: Excon TLS transport
    published: null
    accessed: 2026-12-24
    quote: OpenSSL::SSL::SSLSocket.new(@socket, ssl_context)
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: The Excon client connects to an HTTPS endpoint through Ruby OpenSSL.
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
    label: Excon TLS transport
    operation: tls
    plane: data
    applies_when: HTTPS using the Excon SSL socket.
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
        applies_when: HTTPS using the Excon SSL socket.
        feature: Excon TLS transport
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
        applies_when: HTTPS using the Excon SSL socket.
        feature: Excon TLS transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies: []
---

Excon wraps HTTPS connections in a Ruby OpenSSL socket. The SSL context and server determine the negotiated algorithms.

The [RubyGems release record](https://rubygems.org/api/v2/rubygems/excon/versions/1.24.0.json), accessed 2026-12-24, lists `"version":"1.24.0"`.
