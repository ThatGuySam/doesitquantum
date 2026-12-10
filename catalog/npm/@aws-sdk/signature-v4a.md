---
schema_version: 3
description: AWS SDK for JavaScript SignatureV4a package.
description_source: https://registry.npmjs.org/@aws-sdk%2Fsignature-v4a/latest
latest_known_version: 3.1138.0
latest_known_version_source: https://registry.npmjs.org/@aws-sdk%2Fsignature-v4a/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/@aws-sdk/signature-v4a
dependencies:
  - target: npm/@smithy/signature-v4a
    constraint: ^3.6.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4a/3.1138.0
    basis: declared
  - target: npm/tslib
    constraint: ^2.6.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4a/3.1138.0
    basis: declared
id: "@aws-sdk/signature-v4a"
name: "@aws-sdk/signature-v4a"
kind: "package"
ecosystem: "npm"
vendor: "aws"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://registry.npmjs.org/@aws-sdk%2Fsignature-v4a/latest"
      title: "npm publisher metadata for @aws-sdk/signature-v4a"
      published: null
      accessed: "2026-12-03"
      quote: "AWS SDK for JavaScript SignatureV4a package"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "SigV4a uses ECDSA P-256."
  sources:
    - url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv-create-signed-request.html"
      title: "docs.aws.amazon.com · reference_sigv-create-signed-request.html"
      published: null
      accessed: "2026-12-03"
      quote: "AWS4-ECDSA-P256-SHA256"
summary: "SigV4a signs requests with classical ECDSA P-256."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://registry.npmjs.org/@aws-sdk%2Fsignature-v4a/latest
    title: npm publisher metadata for @aws-sdk/signature-v4a
    published: null
    accessed: '2026-12-03'
    quote: AWS SDK for JavaScript SignatureV4a package
    id: key-exchange-1
  - url: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv-create-signed-request.html
    title: docs.aws.amazon.com · reference_sigv-create-signed-request.html
    published: null
    accessed: '2026-12-03'
    quote: AWS4-ECDSA-P256-SHA256
    id: signatures-1
scopes:
  - id: token-signing
    label: SigV4a request signing
    operation: token-signing
    plane: data
    applies_when: SigV4a signs requests with classical ECDSA P-256.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: SigV4a uses ECDSA P-256.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

SigV4a signs requests with classical ECDSA P-256.
