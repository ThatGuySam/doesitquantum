---
schema_version: 3
description: Package retryablehttp provides a familiar HTTP client interface with automatic retries and exponential backoff.
description_source: https://pkg.go.dev/github.com/hashicorp/go-retryablehttp
latest_known_version: v0.7.8
latest_known_version_source: https://proxy.golang.org/github.com/hashicorp/go-retryablehttp/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: HTTP client with retries; TLS via net/http and crypto/tls.
aliases: []
registry: go/github.com/hashicorp/go-retryablehttp
id: github.com/hashicorp/go-retryablehttp
name: github.com/hashicorp/go-retryablehttp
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
summary: HTTP client with retries; TLS via net/http and crypto/tls.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/hashicorp/go-retryablehttp
dependencies:
  - target: go/github.com/hashicorp/go-cleanhttp
    constraint: v0.5.2
    usage: runtime
    source: https://proxy.golang.org/github.com/hashicorp/go-retryablehttp/@v/v0.7.8.mod
    basis: declared
  - target: go/github.com/hashicorp/go-hclog
    constraint: v1.6.3
    usage: runtime
    source: https://proxy.golang.org/github.com/hashicorp/go-retryablehttp/@v/v0.7.8.mod
    basis: declared
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/hashicorp/go-retryablehttp/v0.7.8/client.go
    title: go-retryablehttp HTTP transport
    published: null
    accessed: 2026-12-10
    quote: cleanhttp.DefaultPooledClient()
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: HTTP client with retries; TLS via net/http and crypto/tls.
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
    label: go-retryablehttp HTTP transport
    operation: tls
    plane: data
    applies_when: HTTPS when the default pooled HTTP client is used.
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
        target: go/github.com/hashicorp/go-cleanhttp
        version_constraint: Go standard-library provider in the selected toolchain
        applies_when: HTTPS when the default pooled HTTP client is used.
        feature: go-retryablehttp HTTP transport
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
        target: go/github.com/hashicorp/go-cleanhttp
        version_constraint: Go standard-library provider in the selected toolchain
        applies_when: HTTPS when the default pooled HTTP client is used.
        feature: go-retryablehttp HTTP transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

HTTP client with retries; TLS via net/http and crypto/tls.
