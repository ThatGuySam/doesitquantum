---
schema_version: 3
description: The AWS Common Runtime Node bindings expose native ECDSA P-256 signing for SigV4a.
description_source: https://raw.githubusercontent.com/awslabs/aws-crt-nodejs/v1.33.5/lib/native/auth.ts
latest_known_version: 1.33.5
latest_known_version_source: https://registry.npmjs.org/aws-crt/1.33.5
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The AWS Common Runtime Node bindings expose native ECDSA P-256 signing for SigV4a.
aliases: []
registry: npm/aws-crt
id: aws-crt
name: AWS Common Runtime for Node.js
kind: package
ecosystem: npm
vendor: AWS
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/awslabs/aws-crt-nodejs/v1.33.5/lib/native/auth.ts
      title: AWS CRT Node signing algorithm selection
      published: null
      accessed: 2026-12-10
      quote: SigV4Asymmetric
signatures:
  status: not-pq
  since_version: null
  algorithm: ECDSA P-256
  note: The SigV4a signing operation uses ECDSA P-256.
  sources:
    - url: https://raw.githubusercontent.com/awslabs/aws-crt-nodejs/v1.33.5/lib/native/auth.ts
      title: AWS CRT Node signing algorithm selection
      published: null
      accessed: 2026-12-10
      quote: SigV4Asymmetric
    - url: https://raw.githubusercontent.com/awslabs/aws-crt-nodejs/v1.33.5/lib/native/auth.ts
      title: AWS CRT Node native signing call
      published: null
      accessed: 2026-12-10
      quote: crt_native.aws_sign_request(request, config
    - url: https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv-create-signed-request.html
      title: AWS IAM SigV4a signing algorithm
      published: null
      accessed: 2026-12-10
      quote: AWS4-ECDSA-P256-SHA256
summary: The AWS Common Runtime Node bindings expose native ECDSA P-256 signing for SigV4a.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://raw.githubusercontent.com/awslabs/aws-crt-nodejs/v1.33.5/lib/native/auth.ts
---

The AWS Common Runtime Node bindings expose native ECDSA P-256 signing for SigV4a.
