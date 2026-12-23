---
schema_version: 3
description: Package credentials provides types for retrieving credentials from credentials sources.
description_source: https://pkg.go.dev/github.com/aws/aws-sdk-go-v2/credentials
latest_known_version: v1.22.3
latest_known_version_source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/credentials/@latest
latest_known_version_checked: 2026-12-23
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares github.com/aws/aws-sdk-go-v2, a networking dependency that can perform requests when used.
aliases: []
registry: go/github.com/aws/aws-sdk-go-v2/credentials
id: github.com/aws/aws-sdk-go-v2/credentials
name: github.com/aws/aws-sdk-go-v2/credentials
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "The endpoint credentials provider accepts an HTTP client for requests to the credentials endpoint."
  sources:
    - url: https://raw.githubusercontent.com/aws/aws-sdk-go-v2/credentials/v1.22.2/credentials/endpointcreds/provider.go
      title: AWS SDK for Go endpoint credentials v1.22.2
      published: null
      accessed: 2026-12-22
      quote: "HTTPClient to handle sending HTTP requests to the target endpoint."
    - url: https://raw.githubusercontent.com/aws/aws-sdk-go-v2/main/credentials/CHANGELOG.md
      title: "AWS SDK for Go v2 credentials changelog"
      published: null
      accessed: "2026-12-12"
      quote: "v1.21.11 (2026-12-10)"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The endpoint credentials provider accepts an HTTP client for requests to the credentials endpoint.
last_verified: 2026-12-22
confidence: unverified
upstream_url: https://github.com/aws/aws-sdk-go-v2
dependencies:
  - target: go/github.com/aws/aws-sdk-go-v2
    constraint: v1.51.2
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/credentials/@v/v1.22.3.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2/feature/ec2/imds
    constraint: v1.20.17
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/credentials/@v/v1.22.3.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2/service/signin
    constraint: v1.16.3
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/credentials/@v/v1.22.3.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2/service/sso
    constraint: v1.41.3
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/credentials/@v/v1.22.3.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2/service/ssooidc
    constraint: v1.46.3
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/credentials/@v/v1.22.3.mod
    basis: declared
  - target: go/github.com/aws/aws-sdk-go-v2/service/sts
    constraint: v1.57.3
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/credentials/@v/v1.22.3.mod
    basis: declared
  - target: go/github.com/aws/smithy-go
    constraint: v1.32.0
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-sdk-go-v2/credentials/@v/v1.22.3.mod
    basis: declared
---

The endpoint credentials provider accepts an HTTP client for requests to the credentials endpoint.
