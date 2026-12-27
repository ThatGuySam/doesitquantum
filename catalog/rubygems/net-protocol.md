---
schema_version: 3
description: The abstract interface for net-* client.
description_source: https://rubygems.org/api/v1/gems/net-protocol.json
latest_known_version: 0.4.0
latest_known_version_source: https://rubygems.org/api/v1/gems/net-protocol.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The package supplies shared socket I/O and TLS helpers to network clients.
aliases: []
registry: rubygems/net-protocol
id: net-protocol
name: net-protocol
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "The helper connects the SSL socket supplied by the caller."
  sources:
    - url: https://raw.githubusercontent.com/ruby/net-protocol/v0.4.0/lib/net/protocol.rb
      title: net-protocol 0.4.0 socket helper
      published: null
      accessed: 2026-12-27
      quote: "def ssl_socket_connect(s, timeout)"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The package supplies shared socket I/O and TLS helpers to network clients.
last_verified: 2026-12-27
confidence: primary
upstream_url: https://github.com/ruby/net-protocol
dependencies:
  - target: rubygems/timeout
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/net-protocol/versions/0.4.0.json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/ruby/net-http/v0.11.1/lib/net/http.rb
    title: rubygems/net-protocol · upstream transport selection
    published: null
    accessed: 2026-12-18
    quote: s = OpenSSL::SSL::SSLSocket.new(s, @ssl_context)
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The package supplies shared socket I/O and TLS helpers to network clients.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs: []
      - role: client
        capability: signatures
        status: unknown
        source_refs: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-1
    label: TLS socket passed by Net::HTTP
    operation: tls
    plane: data
    applies_when: When Net::HTTP passes an OpenSSL SSL socket to the net-protocol connection helper. The installed OpenSSL version determines negotiation.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-1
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
        version_constraint: Documented conditional transport
        applies_when: When Net::HTTP passes an OpenSSL SSL socket to the net-protocol connection helper. The installed OpenSSL version determines negotiation.
        feature: TLS socket passed by Net::HTTP
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: rubygems/openssl
        version_constraint: Documented conditional transport
        applies_when: When Net::HTTP passes an OpenSSL SSL socket to the net-protocol connection helper. The installed OpenSSL version determines negotiation.
        feature: TLS socket passed by Net::HTTP
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The package supplies shared socket I/O and TLS helpers to network clients.
