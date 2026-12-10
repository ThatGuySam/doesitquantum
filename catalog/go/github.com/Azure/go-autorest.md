---
schema_version: 3
description: Package go-autorest provides an HTTP request client for use with Autorest-generated API client packages.
description_source: https://packages.ecosyste.ms/api/v1/registries/proxy.golang.org/packages?sort=dependent_packages_count&order=desc&per_page=100&page=2
latest_known_version: v14.2.0+incompatible
latest_known_version_source: https://proxy.golang.org/github.com/!azure/go-autorest/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: The client sends requests for Azure SDKs using Go HTTP transports.
aliases: []
registry: go/github.com/Azure/go-autorest
id: github.com/Azure/go-autorest
name: github.com/Azure/go-autorest
kind: package
ecosystem: go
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
summary: The client sends requests for Azure SDKs using Go HTTP transports.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/Azure/go-autorest
dependencies: []
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/Azure/go-autorest/v14.2.0/autorest/sender.go
    title: Go AutoRest HTTP transport
    published: null
    accessed: 2026-12-10
    quote: http.Client
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The client sends requests for Azure SDKs using Go HTTP transports.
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
    label: Go AutoRest HTTP transport
    operation: tls
    plane: data
    applies_when: HTTPS via the default Go AutoRest sender.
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
        target: go/net/http
        version_constraint: Go standard-library provider in the selected toolchain
        applies_when: HTTPS via the default Go AutoRest sender.
        feature: Go AutoRest HTTP transport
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
        target: go/net/http
        version_constraint: Go standard-library provider in the selected toolchain
        applies_when: HTTPS via the default Go AutoRest sender.
        feature: Go AutoRest HTTP transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The client sends requests for Azure SDKs using Go HTTP transports.
