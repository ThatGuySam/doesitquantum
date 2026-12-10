---
schema_version: 3
description: Libraries, samples, and tools to help Go developers develop AWS Lambda functions.
description_source: https://pkg.go.dev/github.com/aws/aws-lambda-go
latest_known_version: v1.55.1
latest_known_version_source: https://proxy.golang.org/github.com/aws/aws-lambda-go/@latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Lambda runtime polls the local Lambda Runtime API over plain HTTP via net/http.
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
summary: Lambda runtime polls the local Lambda Runtime API over plain HTTP via net/http.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/aws/aws-lambda-go
dependencies:
  - target: go/github.com/stretchr/testify
    constraint: v1.7.2
    usage: runtime
    source: https://proxy.golang.org/github.com/aws/aws-lambda-go/@v/v1.55.1.mod
    basis: declared
---

Lambda runtime polls the local Lambda Runtime API over plain HTTP via net/http.
