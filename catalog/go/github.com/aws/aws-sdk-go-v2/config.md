---
schema_version: 2
id: "github.com/aws/aws-sdk-go-v2/config"
name: "github.com/aws/aws-sdk-go-v2/config"
kind: "package"
ecosystem: "go"
vendor: "aws"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from AWS credential and service clients using Go HTTPS."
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
  note: "Inherits from AWS credential and service clients using Go HTTPS."
  sources:
    - url: "https://github.com/aws/aws-sdk-go-v2"
      title: "aws/aws-sdk-go-v2 repository description"
      published: null
      accessed: "2026-12-03"
      quote: "AWS SDK for the Go programming language."
summary: "Check AWS credential and service clients using Go HTTPS for the effective algorithms."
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
  - id: registry-1
    url: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/config/@v/v1.33.26.mod
    title: github.com/aws/aws-sdk-go-v2/config v1.33.26 registry dependency declaration
    quote: github.com/aws/aws-sdk-go-v2 v1.49.0
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: AWS Go SDK credential and service HTTPS
    operation: tls
    plane: data
    applies_when: Check AWS credential and service clients using Go HTTPS for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from AWS credential and service clients using Go HTTPS.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: aws-sdk-go-v2
        target: go/github.com/aws/aws-sdk-go-v2
        version_constraint: v1.49.0
        applies_when: Check AWS credential and service clients using Go HTTPS for the effective algorithms.
        feature: Shared AWS SDK request transport
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The v1.33.26 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check AWS credential and service clients using Go HTTPS for the effective algorithms.
