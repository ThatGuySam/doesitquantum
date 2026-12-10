---
schema_version: 3
description: Perform multipart-post requests using Faraday.
description_source: https://rubygems.org/api/v1/gems/faraday-multipart.json
latest_known_version: 1.2.0
latest_known_version_source: https://rubygems.org/api/v1/gems/faraday-multipart.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Faraday middleware that builds multipart request bodies; requests are sent by Faraday and its adapter.
aliases: []
registry: rubygems/faraday-multipart
id: faraday-multipart
name: faraday-multipart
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
summary: Faraday middleware that builds multipart request bodies; requests are sent by Faraday and its adapter.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/lostisland/faraday-multipart
dependencies:
  - target: rubygems/multipart-post
    constraint: ~> 2.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/faraday-multipart/versions/1.2.0.json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/lostisland/faraday-multipart/v1.2.0/lib/faraday/multipart/middleware.rb
    title: Faraday Multipart 1.2.0 middleware
    published: null
    accessed: 2026-12-10
    quote: class Middleware < Faraday::Middleware
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Faraday middleware that builds multipart request bodies; requests are sent by Faraday and its adapter.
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
    label: Multipart request with HTTPS through Faraday
    operation: tls
    plane: data
    applies_when: The application installs this middleware in a Faraday connection with the Net::HTTP adapter and an HTTPS URL.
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
        target: rubygems/faraday
        version_constraint: faraday-multipart 1.2.0 as Faraday request middleware
        applies_when: The application installs this middleware in a Faraday connection with the Net::HTTP adapter and an HTTPS URL.
        feature: Multipart request with HTTPS through Faraday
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
        target: rubygems/faraday
        version_constraint: faraday-multipart 1.2.0 as Faraday request middleware
        applies_when: The application installs this middleware in a Faraday connection with the Net::HTTP adapter and an HTTPS URL.
        feature: Multipart request with HTTPS through Faraday
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Faraday middleware that builds multipart request bodies; requests are sent by Faraday and its adapter.
