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
summary: "Check Go net/http and crypto/tls for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://github.com/aws/aws-sdk-go
    title: aws/aws-sdk-go repository description
    published: null
    accessed: '2026-12-03'
    quote: 'This SDK has reached end-of-support. The AWS SDK for Go v2 is available here: https://github.com/aws/aws-sdk-go-v2'
    id: key-exchange-1
  - url: https://github.com/aws/aws-sdk-go
    title: aws/aws-sdk-go repository description
    published: null
    accessed: '2026-12-03'
    quote: 'This SDK has reached end-of-support. The AWS SDK for Go v2 is available here: https://github.com/aws/aws-sdk-go-v2'
    id: signatures-1
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: Check Go net/http and crypto/tls for the effective algorithms.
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
dependencies:
  - target: go/github.com/jmespath/go-jmespath
    constraint: v0.4.0
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go/@v/v1.55.8.mod
    basis: declared
---

Check Go net/http and crypto/tls for the effective algorithms.
