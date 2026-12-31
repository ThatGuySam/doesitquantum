---
schema_version: 3
description: The config package will load configuration from environment variables, AWS shared configuration file (~/.aws/config).
description_source: https://pkg.go.dev/github.com/aws/aws-sdk-go-v2/config
latest_known_version: v1.34.6
latest_known_version_source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/config/@latest
latest_known_version_checked: 2026-12-31
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: go/github.com/aws/aws-sdk-go-v2/config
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
summary: "The AWS SDK for Go v2 config module supplies configuration to credential and service clients. TLS key exchange depends on the HTTP client used for each HTTPS request."
last_verified: "2026-12-25"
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
    url: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/config/@v/v1.34.3.mod
    title: github.com/aws/aws-sdk-go-v2/config v1.34.3 registry dependency declaration
    quote: github.com/aws/aws-sdk-go-v2 v1.51.2
    published: null
    accessed: '2026-12-25'
scopes:
  - id: tls
    label: AWS Go SDK credential and service HTTPS
    operation: tls
    plane: data
    applies_when: A configured AWS credential provider or service client makes an HTTPS request.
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
        version_constraint: v1.51.2
        applies_when: The AWS SDK for Go v2 client uses the loaded configuration for outbound HTTPS.
        feature: Shared AWS SDK request transport
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The v1.34.3 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: go/github.com/aws/aws-sdk-go-v2
    constraint: v1.51.5
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/config/@v/v1.34.6.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2/credentials
    constraint: v1.22.6
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/config/@v/v1.34.6.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2/feature/ec2/imds
    constraint: v1.20.20
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/config/@v/v1.34.6.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2/service/signin
    constraint: v1.16.6
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/config/@v/v1.34.6.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2/service/sso
    constraint: v1.41.6
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/config/@v/v1.34.6.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2/service/ssooidc
    constraint: v1.46.6
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/config/@v/v1.34.6.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2/service/sts
    constraint: v1.57.6
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/config/@v/v1.34.6.mod
    basis: declared
  - target: go/github.com/aws/smithy-go
    constraint: v1.33.1
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/config/@v/v1.34.6.mod
    basis: declared
---

The AWS SDK for Go v2 config module supplies configuration to credential and service clients. TLS key exchange depends on the HTTP client used for each HTTPS request.
