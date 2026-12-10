---
schema_version: 3
description: Package azcore implements an HTTP request/response middleware pipeline used by Azure SDK clients.
description_source: https://pkg.go.dev/github.com/Azure/azure-sdk-for-go/sdk/azcore
latest_known_version: v1.24.1
latest_known_version_source: https://proxy.golang.org/github.com/!azure/azure-sdk-for-go/sdk/azcore/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: HTTP pipeline core for Azure SDK clients, sending requests via net/http with TLS from crypto/tls.
aliases: []
registry: go/github.com/Azure/azure-sdk-for-go/sdk/azcore
id: github.com/Azure/azure-sdk-for-go/sdk/azcore
name: github.com/Azure/azure-sdk-for-go/sdk/azcore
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
summary: HTTP pipeline core for Azure SDK clients, sending requests via net/http with TLS from crypto/tls.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/Azure/azure-sdk-for-go
dependencies:
  - target: go/github.com/Azure/azure-sdk-for-go/sdk/internal
    constraint: v1.13.1
    usage: runtime
    source: https://proxy.golang.org/github.com/!azure/azure-sdk-for-go/sdk/azcore/@v/v1.24.1.mod
    basis: declared
  - target: go/github.com/stretchr/testify
    constraint: v1.12.1
    usage: runtime
    source: https://proxy.golang.org/github.com/!azure/azure-sdk-for-go/sdk/azcore/@v/v1.24.1.mod
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/Azure/azure-sdk-for-go/sdk/azcore/v1.24.1/sdk/internal/transport/transport.go
    title: Azure Go default HTTP transport
    published: null
    accessed: 2026-12-10
    quote: http.Client
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: HTTP pipeline core for Azure SDK clients, sending requests via net/http with TLS from crypto/tls.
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
    label: Azure Go default HTTP transport
    operation: tls
    plane: data
    applies_when: HTTPS through the default transport of the native Azure Go SDK build.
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
        version_constraint: Standard HTTP transport in the selected Go toolchain
        applies_when: HTTPS through the default transport of the native Azure Go SDK build.
        feature: Azure Go default HTTP transport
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
        version_constraint: Standard HTTP transport in the selected Go toolchain
        applies_when: HTTPS through the default transport of the native Azure Go SDK build.
        feature: Azure Go default HTTP transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

HTTP pipeline core for Azure SDK clients, sending requests via net/http with TLS from crypto/tls.
