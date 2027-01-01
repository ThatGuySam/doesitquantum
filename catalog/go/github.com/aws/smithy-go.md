---
schema_version: 3
description: Package smithy provides the core components for a Smithy SDK.
description_source: https://pkg.go.dev/github.com/aws/smithy-go
latest_known_version: v1.34.0
latest_known_version_source: https://proxy.golang.org/github.com/aws/smithy-go/@latest
latest_known_version_checked: 2027-01-01
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Core Smithy SDK runtime including the HTTP transport middleware used by AWS SDK clients (net/http, crypto/tls).
aliases: []
registry: go/github.com/aws/smithy-go
id: github.com/aws/smithy-go
name: github.com/aws/smithy-go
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
summary: Core Smithy SDK runtime including the HTTP transport middleware used by AWS SDK clients (net/http, crypto/tls).
last_verified: 2026-12-28
confidence: unverified
upstream_url: https://github.com/aws/smithy-go
dependencies: []
scope_sources:
  - id: latest-release
    url: https://proxy.golang.org/github.com/aws/smithy-go/@v/v1.33.1.info
    title: Smithy Go v1.33.1 on the Go module proxy
    published: null
    accessed: 2026-12-29
    quote: '"Version":"v1.33.1"'
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/aws/smithy-go/v1.33.1/transport/http/client.go
    title: go/github.com/aws/smithy-go · upstream transport selection
    published: null
    accessed: 2026-12-29
    quote: resp, err := client.Do(builtRequest)
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: Core Smithy SDK runtime including the HTTP transport middleware used by AWS SDK clients (net/http, crypto/tls).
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
    label: Stock Go HTTP transport for Smithy
    operation: tls
    plane: data
    applies_when: When Smithy sends an HTTPS request using the standard net/http client transport supplied by the caller. A custom ClientDo may select a different transport.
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
        version_constraint: Documented conditional transport
        applies_when: When Smithy sends an HTTPS request using the standard net/http client transport supplied by the caller. A custom ClientDo may select a different transport.
        feature: Stock Go HTTP transport for Smithy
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
        version_constraint: Documented conditional transport
        applies_when: When Smithy sends an HTTPS request using the standard net/http client transport supplied by the caller. A custom ClientDo may select a different transport.
        feature: Stock Go HTTP transport for Smithy
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

Core Smithy SDK runtime including the HTTP transport middleware used by AWS SDK clients (net/http, crypto/tls).
