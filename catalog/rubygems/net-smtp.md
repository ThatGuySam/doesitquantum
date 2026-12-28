---
schema_version: 3
description: Simple Mail Transfer Protocol client library for Ruby.
description_source: https://rubygems.org/api/v1/gems/net-smtp.json
latest_known_version: 0.5.2
latest_known_version_source: https://rubygems.org/api/v1/gems/net-smtp.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: SMTP client that opens connections; STARTTLS/SMTPS via Ruby's openssl.
aliases: []
registry: rubygems/net-smtp
id: net-smtp
name: net-smtp
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "The default auto setting uses STARTTLS when the server supports it. The negotiated group depends on the TLS configuration and peer."
  sources:
    - url: https://raw.githubusercontent.com/ruby/net-smtp/v0.5.2/lib/net/smtp.rb
      title: "net-smtp 0.5.2 STARTTLS behavior"
      published: null
      accessed: 2026-12-28
      quote: "if +:auto+, use STARTTLS when the server supports it"
    - url: https://raw.githubusercontent.com/ruby/net-smtp/v0.5.2/lib/net/smtp.rb
      title: "net-smtp 0.5.2 connection defaults"
      published: null
      accessed: 2026-12-28
      quote: "tls: false, starttls: :auto, tls_verify: true"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: SMTP client that opens connections; STARTTLS/SMTPS via Ruby's openssl.
last_verified: 2026-12-28
confidence: primary
upstream_url: https://github.com/ruby/net-smtp
dependencies:
  - target: rubygems/net-protocol
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/net-smtp/versions/0.5.2.json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/ruby/net-smtp/v0.5.2/lib/net/smtp.rb
    title: Ruby SMTP TLS transport
    published: null
    accessed: 2026-12-10
    quote: OpenSSL::SSL::SSLSocket.new
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: SMTP client that opens connections; STARTTLS/SMTPS via Ruby's openssl.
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
    label: Ruby SMTP TLS transport
    operation: tls
    plane: data
    applies_when: SMTP over TLS or after STARTTLS.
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
        version_constraint: Provider used by the cited implementation
        applies_when: SMTP over TLS or after STARTTLS.
        feature: Ruby SMTP TLS transport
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
        version_constraint: Provider used by the cited implementation
        applies_when: SMTP over TLS or after STARTTLS.
        feature: Ruby SMTP TLS transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

SMTP client that opens connections; STARTTLS/SMTPS via Ruby's openssl.
