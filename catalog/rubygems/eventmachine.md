---
schema_version: 3
description: EventMachine implements a fast, single-threaded engine for arbitrary network communications.
description_source: https://rubygems.org/api/v1/gems/eventmachine.json
latest_known_version: 1.2.7
latest_known_version_source: https://rubygems.org/api/v1/gems/eventmachine.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: Event-driven network engine; its start_tls integrates OpenSSL, which performs the TLS handshake.
aliases: []
registry: rubygems/eventmachine
id: eventmachine
name: eventmachine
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
summary: Event-driven network engine; its start_tls integrates OpenSSL, which performs the TLS handshake.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/eventmachine/eventmachine
dependencies: []
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/eventmachine/eventmachine/v1.2.7/ext/ssl.cpp
    title: EventMachine OpenSSL TLS transport
    published: null
    accessed: 2026-12-10
    quote: SSL_CTX_new
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Event-driven network engine; its start_tls integrates OpenSSL, which performs the TLS handshake.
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
    label: EventMachine OpenSSL TLS transport
    operation: tls
    plane: data
    applies_when: EventMachine built with OpenSSL and a connection configured for TLS.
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
        target: tool/openssl
        version_constraint: Provider used by the cited implementation
        applies_when: EventMachine built with OpenSSL and a connection configured for TLS.
        feature: EventMachine OpenSSL TLS transport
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
        target: tool/openssl
        version_constraint: Provider used by the cited implementation
        applies_when: EventMachine built with OpenSSL and a connection configured for TLS.
        feature: EventMachine OpenSSL TLS transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Event-driven network engine; its start_tls integrates OpenSSL, which performs the TLS handshake.
