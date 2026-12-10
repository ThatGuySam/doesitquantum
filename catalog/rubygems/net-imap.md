---
schema_version: 3
description: Ruby client api for Internet Message Access Protocol.
description_source: https://rubygems.org/api/v1/gems/net-imap.json
latest_known_version: 0.6.9
latest_known_version_source: https://rubygems.org/api/v1/gems/net-imap.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: IMAP client that opens connections; TLS via Ruby's openssl extension.
aliases: []
registry: rubygems/net-imap
id: net-imap
name: net-imap
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: IMAP client that opens connections; TLS via Ruby's openssl extension.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/ruby/net-imap
dependencies:
  - target: rubygems/date
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/net-imap/versions/0.6.9.json
    basis: declared
  - target: rubygems/net-protocol
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/net-imap/versions/0.6.9.json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/ruby/net-imap/v0.6.9/lib/net/imap.rb
    title: Ruby IMAP TLS transport
    published: null
    accessed: 2026-12-10
    quote: OpenSSL::SSL::SSLSocket.new
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: IMAP client that opens connections; TLS via Ruby's openssl extension.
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
    label: Ruby IMAP TLS transport
    operation: tls
    plane: data
    applies_when: IMAPS connections or IMAP upgraded with STARTTLS.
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
        applies_when: IMAPS connections or IMAP upgraded with STARTTLS.
        feature: Ruby IMAP TLS transport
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
        applies_when: IMAPS connections or IMAP upgraded with STARTTLS.
        feature: Ruby IMAP TLS transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

IMAP client that opens connections; TLS via Ruby's openssl extension.
