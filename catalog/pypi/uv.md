---
schema_version: 3
description: An extremely fast Python package and project manager, written in Rust.
description_source: https://pypi.org/pypi/uv/json
latest_known_version: 0.13.13
latest_known_version_source: https://pypi.org/pypi/uv/json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The package manager downloads packages and Python builds from network sources.
aliases: []
registry: pypi/uv
id: uv
name: uv
kind: package
ecosystem: pypi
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
summary: The package manager downloads packages and Python builds from network sources.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/astral-sh/uv
dependencies: []
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/astral-sh/uv/0.13.13/crates/uv-client/src/base_client.rs
    title: uv Rust HTTP client
    published: null
    accessed: 2026-12-10
    quote: use reqwest::{Certificate, Client, ClientBuilder
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The package manager downloads packages and Python builds from network sources.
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
    label: uv Rust HTTP client
    operation: tls
    plane: data
    applies_when: HTTPS through the uv default native client.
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
        target: crates/reqwest
        version_constraint: Provider used by the cited transport path
        applies_when: HTTPS through the uv default native client.
        feature: uv Rust HTTP client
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
        target: crates/reqwest
        version_constraint: Provider used by the cited transport path
        applies_when: HTTPS through the uv default native client.
        feature: uv Rust HTTP client
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The package manager downloads packages and Python builds from network sources.
