---
schema_version: 3
description: Libraries, samples, and tools to help Go developers develop AWS Lambda functions.
description_source: https://pkg.go.dev/github.com/aws/aws-lambda-go
latest_known_version: v1.55.1
latest_known_version_source: https://proxy.golang.org/github.com/aws/aws-lambda-go/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-10
applicability:
  value: not-applicable
  reason_code: local-only
  reason: The Go Lambda runtime polls its local Runtime API over plain HTTP within the execution environment.
aliases: []
registry: go/github.com/aws/aws-lambda-go
id: github.com/aws/aws-lambda-go
name: github.com/aws/aws-lambda-go
kind: package
ecosystem: go
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://docs.aws.amazon.com/lambda/latest/dg/runtimes-api.html
      title: go/github.com/aws/aws-lambda-go · upstream operation
      published: null
      accessed: 2026-12-10
      quote: send response data back within the Lambda execution environment
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://docs.aws.amazon.com/lambda/latest/dg/runtimes-api.html
      title: go/github.com/aws/aws-lambda-go · upstream operation
      published: null
      accessed: 2026-12-10
      quote: send response data back within the Lambda execution environment
summary: Lambda runtime polls the local Lambda Runtime API over plain HTTP via net/http.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/aws/aws-lambda-go
dependencies:
  - target: go/github.com/stretchr/testify
    constraint: v1.7.2
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-lambda-go/@v/v1.55.1.mod
    basis: declared
---

Lambda runtime polls the local Lambda Runtime API over plain HTTP via net/http.
