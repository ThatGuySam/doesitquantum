---
schema_version: 3
description: Package kms provides the API client, operations, and parameter types for AWS Key Management Service.
description_source: https://pkg.go.dev/github.com/aws/aws-sdk-go-v2/service/kms
latest_known_version: v1.66.3
latest_known_version_source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/service/kms/@latest
latest_known_version_checked: 2026-12-31
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/github.com/aws/aws-sdk-go-v2/service/kms
id: "github.com/aws/aws-sdk-go-v2/service/kms"
name: "github.com/aws/aws-sdk-go-v2/service/kms"
kind: "package"
ecosystem: "go"
vendor: "aws"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go HTTPS and AWS KMS operations."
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
  note: "Inherits from Go HTTPS and AWS KMS operations."
  sources:
    - url: "https://github.com/aws/aws-sdk-go-v2"
      title: "aws/aws-sdk-go-v2 repository description"
      published: null
      accessed: "2026-12-03"
      quote: "AWS SDK for the Go programming language."
summary: "The AWS KMS client for Go relies on its SDK transport for HTTPS. A KMS operation can use a separate key and algorithm."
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
    url: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/service/kms/@v/v1.63.3.mod
    title: github.com/aws/aws-sdk-go-v2/service/kms v1.63.3 registry dependency declaration
    quote: github.com/aws/aws-sdk-go-v2 v1.49.0
    published: null
    accessed: '2026-12-03'
scopes:
  - id: tls
    label: AWS KMS Go API HTTPS
    operation: tls
    plane: data
    applies_when: The Go application makes an AWS KMS request over HTTPS.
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
        note: Inherits from Go HTTPS and AWS KMS operations.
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
        applies_when: The KMS client uses the AWS SDK for Go v2 HTTP transport for the request.
        feature: Shared AWS SDK request transport
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The v1.63.3 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: go/github.com/aws/aws-sdk-go-v2
    constraint: v1.51.4
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/service/kms/@v/v1.66.2.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2/internal/configsources
    constraint: v1.5.22
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/service/kms/@v/v1.66.2.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2/internal/endpoints/v2
    constraint: v2.8.22
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/service/kms/@v/v1.66.2.mod
    basis: declared
  - target: go/github.com/aws/smithy-go
    constraint: v1.33.1
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/service/kms/@v/v1.66.2.mod
    basis: declared
---

The AWS KMS client for Go relies on its SDK transport for HTTPS. A KMS operation can use a separate key and algorithm.
