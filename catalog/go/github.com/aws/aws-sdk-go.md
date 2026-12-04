---
schema_version: 2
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
---

Check Go net/http and crypto/tls for the effective algorithms.
