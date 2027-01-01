---
schema_version: 3
description: Package cleanhttp offers convenience utilities for acquiring "clean" http.Transport and http.Client structs.
description_source: https://raw.githubusercontent.com/hashicorp/go-cleanhttp/v0.5.2/doc.go
latest_known_version: v0.5.2
latest_known_version_source: https://proxy.golang.org/github.com/hashicorp/go-cleanhttp/@latest
latest_known_version_checked: 2027-01-01
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The package supplies HTTP clients and transports that send requests through Go's net/http.
aliases: []
registry: go/github.com/hashicorp/go-cleanhttp
id: github.com/hashicorp/go-cleanhttp
name: github.com/hashicorp/go-cleanhttp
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
summary: The package supplies HTTP clients and transports that send requests through Go's net/http.
last_verified: 2027-01-01
confidence: unverified
statement_hosts:
  - raw.githubusercontent.com/hashicorp
statements:
  - url: https://raw.githubusercontent.com/hashicorp/go-cleanhttp/v0.5.2/doc.go
    title: HashiCorp go-cleanhttp v0.5.2 package documentation
    publisher: HashiCorp
    published: null
    accessed: 2027-01-01
    kind: documentation
    quote: "Package cleanhttp offers convenience utilities for acquiring \"clean\"\n// http.Transport and http.Client structs."
upstream_url: https://github.com/hashicorp/go-cleanhttp
dependencies: []
scope_sources:
  - id: trace-provider-1
    url: https://raw.githubusercontent.com/hashicorp/go-cleanhttp/v0.5.2/cleanhttp.go
    title: go-cleanhttp HTTP transport
    published: null
    accessed: 2026-12-10
    quote: http.Transport
scopes:
  - id: catalog-assessment
    label: Existing catalog assessment
    operation: tls
    plane: data
    applies_when: The package supplies HTTP clients and transports that send requests through Go's net/http.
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
    label: go-cleanhttp HTTP transport
    operation: tls
    plane: data
    applies_when: HTTPS on an HTTP client created by go-cleanhttp.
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
        applies_when: HTTPS on an HTTP client created by go-cleanhttp.
        feature: go-cleanhttp HTTP transport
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
        applies_when: HTTPS on an HTTP client created by go-cleanhttp.
        feature: go-cleanhttp HTTP transport
        source_refs:
          - trace-provider-1
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
headline_scope: catalog-assessment
---

The package supplies HTTP clients and transports that send requests through Go's net/http.

## Official statements

- [HashiCorp go-cleanhttp v0.5.2 package documentation](<https://raw.githubusercontent.com/hashicorp/go-cleanhttp/v0.5.2/doc.go>) · read 2027-01-01
