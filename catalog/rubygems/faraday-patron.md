---
schema_version: 3
description: Faraday adapter for Patron.
description_source: https://rubygems.org/api/v1/gems/faraday-patron.json
latest_known_version: 3.0.0
latest_known_version_source: https://rubygems.org/api/v1/gems/faraday-patron.json
latest_known_version_checked: 2026-12-28
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Faraday adapter that sends requests via Patron (libcurl).
aliases: []
registry: rubygems/faraday-patron
id: faraday-patron
name: faraday-patron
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
summary: Faraday adapter that sends requests via Patron (libcurl).
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/lostisland/faraday-patron
dependencies:
  - target: rubygems/faraday
    constraint: ~> 2.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/faraday-patron/versions/3.0.0.json
    basis: declared
  - target: rubygems/patron
    constraint: ~> 1.3
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/faraday-patron/versions/3.0.0.json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://github.com/toland/patron
    title: Faraday Patron HTTPS transport
    published: null
    accessed: 2026-12-10
    quote: based on libcurl
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Faraday adapter that sends requests via Patron (libcurl).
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
    label: Faraday Patron HTTPS transport
    operation: tls
    plane: data
    applies_when: HTTPS on a Faraday connection configured to use its Patron adapter.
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
        target: tool/curl
        version_constraint: Patron’s linked libcurl and its TLS backend
        applies_when: HTTPS on a Faraday connection configured to use its Patron adapter.
        feature: Faraday Patron HTTPS transport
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
        target: tool/curl
        version_constraint: Patron’s linked libcurl and its TLS backend
        applies_when: HTTPS on a Faraday connection configured to use its Patron adapter.
        feature: Faraday Patron HTTPS transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Faraday adapter that sends requests via Patron (libcurl).
