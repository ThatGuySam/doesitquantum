---
schema_version: 3
description: Very lightweight libcurl wrapper.
description_source: https://rubygems.org/api/v1/gems/ethon.json
latest_known_version: 0.19.2
latest_known_version_source: https://rubygems.org/api/v1/gems/ethon.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: FFI wrapper around libcurl, which performs the HTTP connections and TLS.
aliases: []
registry: rubygems/ethon
id: ethon
name: ethon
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
summary: FFI wrapper around libcurl, which performs the HTTP connections and TLS.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/typhoeus/ethon/tree/v0.19.2
dependencies:
  - target: rubygems/ffi
    constraint: ">= 1.15.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/ethon/versions/0.19.2.json
    basis: declared
  - target: rubygems/logger
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/ethon/versions/0.19.2.json
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/typhoeus/ethon/v0.19.2/README.md
    title: Ethon libcurl transport
    published: null
    accessed: 2026-12-10
    quote: libcurl
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: FFI wrapper around libcurl, which performs the HTTP connections and TLS.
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
    label: Ethon libcurl transport
    operation: tls
    plane: data
    applies_when: HTTPS transfer using Ethon and the libcurl backend loaded on this installation.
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
        version_constraint: Provider used by the cited implementation
        applies_when: HTTPS transfer using Ethon and the libcurl backend loaded on this installation.
        feature: Ethon libcurl transport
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
        version_constraint: Provider used by the cited implementation
        applies_when: HTTPS transfer using Ethon and the libcurl backend loaded on this installation.
        feature: Ethon libcurl transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

FFI wrapper around libcurl, which performs the HTTP connections and TLS.
