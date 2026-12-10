---
schema_version: 3
description: Faraday adapter for EM::Synchrony.
description_source: https://rubygems.org/api/v1/gems/faraday-em_synchrony.json
latest_known_version: 1.0.1
latest_known_version_source: https://rubygems.org/api/v1/gems/faraday-em_synchrony.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Faraday adapter that sends requests through em-http-request under EM::Synchrony.
aliases: []
registry: rubygems/faraday-em_synchrony
id: faraday-em_synchrony
name: faraday-em_synchrony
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
summary: Faraday adapter that sends requests through em-http-request under EM::Synchrony.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/lostisland/faraday-em_synchrony
dependencies: []
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/lostisland/faraday-em_synchrony/v1.0.1/lib/faraday/adapter/em_synchrony.rb
    title: Faraday EM::Synchrony HTTPS requests
    published: null
    accessed: 2026-12-10
    quote: EventMachine::HttpRequest.new(
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Faraday adapter that sends requests through em-http-request under EM::Synchrony.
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
    label: Faraday EM::Synchrony HTTPS requests
    operation: tls
    plane: data
    applies_when: HTTPS with the EM::Synchrony Faraday adapter and its em-http-request dependency installed.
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
        target: rubygems/em-http-request
        version_constraint: EventMachine HTTP request client
        applies_when: HTTPS with the EM::Synchrony Faraday adapter and its em-http-request dependency installed.
        feature: Faraday EM::Synchrony HTTPS requests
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
        target: rubygems/em-http-request
        version_constraint: EventMachine HTTP request client
        applies_when: HTTPS with the EM::Synchrony Faraday adapter and its em-http-request dependency installed.
        feature: Faraday EM::Synchrony HTTPS requests
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Faraday adapter that sends requests through em-http-request under EM::Synchrony.
