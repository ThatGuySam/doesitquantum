---
schema_version: 3
description: Package sdk is the official AWS SDK v2 for the Go programming language.
description_source: https://pkg.go.dev/github.com/aws/aws-sdk-go-v2
latest_known_version: v1.49.1
latest_known_version_source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/github.com/aws/aws-sdk-go-v2
id: "github.com/aws/aws-sdk-go-v2"
name: "github.com/aws/aws-sdk-go-v2"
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
    - url: "https://github.com/aws/aws-sdk-go-v2"
      title: "aws/aws-sdk-go-v2 repository description"
      published: null
      accessed: "2026-12-03"
      quote: "AWS SDK for the Go programming language."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go HTTPS or configured AWS service authentication."
  sources:
    - url: "https://github.com/aws/aws-sdk-go-v2"
      title: "aws/aws-sdk-go-v2 repository description"
      published: null
      accessed: "2026-12-03"
      quote: "AWS SDK for the Go programming language."
summary: "Check Go net/http and crypto/tls for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/aws/aws-sdk-go-v2
    title: aws/aws-sdk-go-v2 repository description
    published: null
    accessed: '2026-12-03'
    quote: AWS SDK for the Go programming language.
    id: key-exchange-1
  - url: https://github.com/aws/aws-sdk-go-v2
    title: aws/aws-sdk-go-v2 repository description
    published: null
    accessed: '2026-12-03'
    quote: AWS SDK for the Go programming language.
    id: signatures-1
  - id: aws-go-tls
    url: https://docs.aws.amazon.com/sdk-for-go/v2/developer-guide/enforcing-tls.html
    title: AWS SDK for Go v2 TLS configuration
    quote: a custom HTTP client whose transport specifies a tls.Config
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: AWS SDK Go v2 outbound HTTPS
    operation: tls
    plane: data
    applies_when: AWS SDK for Go v2 using the Go standard HTTP/TLS transport. Custom transports can select a different TLS implementation.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - aws-go-tls
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Go net/http and crypto/tls.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: tls
        target: go/crypto/tls
        version_constraint: Go 1.24 or later for standardized ML-KEM
        applies_when: AWS SDK for Go v2 using the Go standard HTTP/TLS transport. Custom transports can select a different TLS implementation.
        feature: Go crypto/tls implementation
        source_refs:
          - aws-go-tls
        selection: selected
        evaluation:
          status: unresolved
          note: The compiled Go toolchain and supplied tls.Config determine the supported groups.
dependencies:
  - target: go/github.com/aws/smithy-go
    constraint: v1.29.0
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/@v/v1.49.1.mod
    basis: declared
---

Check Go net/http and crypto/tls for the effective algorithms.
