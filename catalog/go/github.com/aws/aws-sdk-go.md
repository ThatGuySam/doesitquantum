---
schema_version: 3
description: Package sdk is the official AWS SDK for the Go programming language.
description_source: https://pkg.go.dev/github.com/aws/aws-sdk-go
latest_known_version: v1.55.8
latest_known_version_source: https://proxy.golang.org/github.com/aws/aws-sdk-go/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/github.com/aws/aws-sdk-go
id: "github.com/aws/aws-sdk-go"
name: "github.com/aws/aws-sdk-go"
kind: "package"
ecosystem: "go"
vendor: "aws"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go net/http and crypto/tls."
  sources:
    - url: "https://github.com/aws/aws-sdk-go"
      title: "aws/aws-sdk-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "This SDK has reached end-of-support. The AWS SDK for Go v2 is available here: https://github.com/aws/aws-sdk-go-v2"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go HTTPS or configured AWS service authentication."
  sources:
    - url: "https://github.com/aws/aws-sdk-go"
      title: "aws/aws-sdk-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "This SDK has reached end-of-support. The AWS SDK for Go v2 is available here: https://github.com/aws/aws-sdk-go-v2"
summary: "The AWS SDK for Go v1 relies on the Go HTTP client for HTTPS. The selected TLS settings and AWS service authentication determine the algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/aws/aws-sdk-go
    title: aws/aws-sdk-go repository description
    published: null
    accessed: 2026-12-03
    quote: "This SDK has reached end-of-support. The AWS SDK for Go v2 is available here: https://github.com/aws/aws-sdk-go-v2"
    id: key-exchange-1
  - url: https://github.com/aws/aws-sdk-go
    title: aws/aws-sdk-go repository description
    published: null
    accessed: 2026-12-03
    quote: "This SDK has reached end-of-support. The AWS SDK for Go v2 is available here: https://github.com/aws/aws-sdk-go-v2"
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/aws/aws-sdk-go/v1.55.8/aws/defaults/defaults.go
    title: AWS SDK for Go v1 HTTP client
    published: null
    accessed: 2026-12-10
    quote: http.DefaultClient
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: A v1 SDK client sends an AWS service request over HTTPS.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Go net/http and crypto/tls.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: AWS SDK for Go v1 HTTP client
    operation: tls
    plane: data
    applies_when: HTTPS requests using the v1 SDK default HTTP client.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: runtime/go
        version_constraint: Go net/http from the selected toolchain
        applies_when: HTTPS requests using the v1 SDK default HTTP client.
        feature: AWS SDK for Go v1 HTTP client
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: runtime/go
        version_constraint: Go net/http from the selected toolchain
        applies_when: HTTPS requests using the v1 SDK default HTTP client.
        feature: AWS SDK for Go v1 HTTP client
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: go/github.com/jmespath/go-jmespath
    constraint: v0.4.0
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go/@v/v1.55.8.mod
    basis: declared
---

The AWS SDK for Go v1 relies on the Go HTTP client for HTTPS. The selected TLS settings and AWS service authentication determine the algorithms.
