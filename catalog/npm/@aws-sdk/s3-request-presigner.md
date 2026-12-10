---
schema_version: 3
description: This AWS SDK package generates signed URLs for Amazon S3 requests.
description_source: https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/Package/-aws-sdk-s3-request-presigner/
latest_known_version: 3.1188.0
latest_known_version_source: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/@aws-sdk/s3-request-presigner
dependencies:
  - target: npm/@aws-sdk/core
    constraint: ^3.981.4
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner/3.1188.0
    basis: declared
  - target: npm/@aws-sdk/signature-v4-multi-region
    constraint: ^3.996.53
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner/3.1188.0
    basis: declared
  - target: npm/@aws-sdk/types
    constraint: ^3.975.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner/3.1188.0
    basis: declared
  - target: npm/@smithy/core
    constraint: ^3.42.0
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner/3.1188.0
    basis: declared
  - target: npm/@smithy/types
    constraint: ^4.21.0
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner/3.1188.0
    basis: declared
  - target: npm/tslib
    constraint: ^2.6.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner/3.1188.0
    basis: declared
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
    - url: "https://registry.npmjs.org/@aws-sdk%2Fs3-request-presigner/3.1187.0"
      title: "npm publisher record for @aws-sdk/s3-request-presigner 3.1187.0"
      published: null
      accessed: "2026-12-09"
      quote: "\"version\":\"3.1187.0\""
summary: "The configured AWS SDK signer determines the presigned request signature."
last_verified: "2026-12-09"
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
