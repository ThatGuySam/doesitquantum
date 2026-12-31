---
schema_version: 3
description: Package sdk is the official AWS SDK v2 for the Go programming language.
description_source: https://pkg.go.dev/github.com/aws/aws-sdk-go-v2
latest_known_version: v1.51.5
latest_known_version_source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/@latest
latest_known_version_checked: 2026-12-31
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
  note: "Outside FIPS mode the SDK’s default transport uses Go’s curve preferences, including X25519MLKEM768 from Go 1.24. The SDK sets separate curve preferences in FIPS mode."
  sources:
    - url: "https://github.com/aws/aws-sdk-go-v2"
      title: "aws/aws-sdk-go-v2 repository description"
      published: null
      accessed: "2026-12-03"
      quote: "AWS SDK for the Go programming language."
    - url: https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html#pq-sdk-go
      title: AWS SDK for Go hybrid TLS guidance
      published: null
      accessed: 2026-12-14
      quote: "Golang supports and prefers PQ TLS as of v1.24"
    - url: https://raw.githubusercontent.com/aws/aws-sdk-go-v2/v1.51.5/aws/transport/http/client.go
      title: AWS SDK for Go v2 v1.51.5 default transport
      published: null
      accessed: 2026-12-31
      quote: "Outside FIPS mode it returns nil so Go's own defaults apply,\n// preserving X25519 and the post-quantum X25519MLKEM768 hybrid."
    - url: https://raw.githubusercontent.com/aws/aws-sdk-go-v2/v1.51.5/aws/transport/http/client.go
      title: AWS SDK for Go v2 v1.51.5 FIPS transport
      published: null
      accessed: 2026-12-31
      quote: "list applied to the default transport when the FIPS 140-3 module is active."
    - url: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/@v/v1.51.5.info
      title: AWS SDK for Go v2 module release
      published: null
      accessed: 2026-12-31
      quote: "\"Version\":\"v1.51.5\""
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
summary: "Outside FIPS mode, the default AWS SDK for Go v2 transport follows Go’s TLS group preferences, which include X25519MLKEM768 from Go 1.24. FIPS mode uses a separate list."
last_verified: "2026-12-31"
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
  - url: https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html#pq-sdk-go
    title: AWS SDK for Go hybrid TLS guidance
    published: null
    accessed: 2026-12-14
    quote: "Golang supports and prefers PQ TLS as of v1.24"
    id: aws-go-pq
  - url: https://raw.githubusercontent.com/aws/aws-sdk-go-v2/v1.51.5/aws/transport/http/client.go
    title: AWS SDK for Go v2 v1.51.5 default transport
    published: null
    accessed: 2026-12-31
    quote: "Outside FIPS mode it returns nil so Go's own defaults apply,\n// preserving X25519 and the post-quantum X25519MLKEM768 hybrid."
    id: aws-go-curves
  - url: https://raw.githubusercontent.com/aws/aws-sdk-go-v2/v1.51.5/aws/transport/http/client.go
    title: AWS SDK for Go v2 v1.51.5 FIPS transport
    published: null
    accessed: 2026-12-31
    quote: "list applied to the default transport when the FIPS 140-3 module is active."
    id: aws-go-fips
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
        note: Outside FIPS mode the SDK’s default transport uses Go’s curve preferences, including X25519MLKEM768 from Go 1.24. The SDK sets separate curve preferences in FIPS mode.
        source_refs:
          - key-exchange-1
          - aws-go-fips
          - aws-go-curves
          - aws-go-pq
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
    constraint: v1.33.1
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/@v/v1.51.5.mod
    basis: declared
---

Outside FIPS mode, the default AWS SDK for Go v2 transport follows Go’s TLS group preferences, which include X25519MLKEM768 from Go 1.24. FIPS mode uses a separate list.
