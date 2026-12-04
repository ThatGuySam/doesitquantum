---
schema_version: 2
id: "@aws-sdk/s3-request-presigner"
name: "@aws-sdk/s3-request-presigner"
kind: "package"
ecosystem: "npm"
vendor: "aws"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://raw.githubusercontent.com/aws/aws-sdk-js-v3/main/packages/s3-request-presigner/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "getSignedUrl"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from AWS SDK signer configured for the request."
  sources:
    - url: "https://raw.githubusercontent.com/aws/aws-sdk-js-v3/main/packages/s3-request-presigner/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "getSignedUrl"
summary: "The configured AWS SDK signer determines the presigned request signature."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/main/packages/s3-request-presigner/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: getSignedUrl
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/main/packages/s3-request-presigner/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: getSignedUrl
    id: signatures-1
scopes:
  - id: token-signing
    label: S3 request presigning
    operation: token-signing
    plane: data
    applies_when: The configured AWS SDK signer determines the presigned request signature.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims: []
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

The configured AWS SDK signer determines the presigned request signature.
