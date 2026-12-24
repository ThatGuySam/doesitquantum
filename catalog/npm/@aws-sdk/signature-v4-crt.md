---
schema_version: 3
description: The AWS SDK CRT signer delegates SigV4a signing to the AWS Common Runtime through its loader.
description_source: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1188.0/packages/signature-v4-crt/src/CrtSignerV4.ts
latest_known_version: 3.1197.0
latest_known_version_source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-crt/latest
latest_known_version_checked: 2026-12-24
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: The AWS SDK CRT signer delegates SigV4a signing to the AWS Common Runtime through its loader.
aliases: []
registry: npm/@aws-sdk/signature-v4-crt
id: "@aws-sdk/signature-v4-crt"
name: AWS SDK CRT request signer
kind: package
ecosystem: npm
vendor: AWS
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: This trace covers a signing operation.
  sources:
    - url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1188.0/packages/signature-v4-crt/src/CrtSignerV4.ts
      title: AWS SDK CRT signer source
      published: null
      accessed: 2026-12-10
      quote: import { auth as crtAuth, http as crtHttp, io as crtIO } from "@aws-sdk/crt-loader";
    - url: https://registry.npmjs.org/@aws-sdk%2Fsignature-v4-crt/3.1189.0
      title: "AWS SDK CRT signer 3.1189.0 npm record"
      published: null
      accessed: "2026-12-12"
      quote: "\"version\":\"3.1189.0\""
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The AWS SDK CRT signer delegates SigV4a signing to the AWS Common Runtime through its loader.
  sources:
    - url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1188.0/packages/signature-v4-crt/src/CrtSignerV4.ts
      title: AWS SDK CRT signer source
      published: null
      accessed: 2026-12-10
      quote: import { auth as crtAuth, http as crtHttp, io as crtIO } from "@aws-sdk/crt-loader";
    - url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1188.0/packages/signature-v4-crt/src/CrtSignerV4.ts
      title: AWS SDK native signing call
      published: null
      accessed: 2026-12-10
      quote: return await crtAuth.aws_sign_request(request, crtConfig);
summary: The AWS SDK CRT signer delegates SigV4a signing to the AWS Common Runtime through its loader.
last_verified: 2026-12-12
confidence: primary
upstream_url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1188.0/packages/signature-v4-crt/src/CrtSignerV4.ts
dependencies:
  - target: npm/@aws-sdk/crt-loader
    constraint: ^3.972.92 for the CRT-backed SigV4a signer
    usage: possible
    phase: runtime
    source: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1188.0/packages/signature-v4-crt/src/CrtSignerV4.ts
    basis: declared
  - target: npm/@aws-sdk/crt-loader
    constraint: ^3.972.95
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-crt/3.1197.0
    basis: declared
  - target: npm/@aws-sdk/signature-v4-multi-region
    constraint: ^3.996.53
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-crt/3.1197.0
    basis: declared
  - target: npm/@aws-sdk/types
    constraint: ^3.975.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-crt/3.1197.0
    basis: declared
  - target: npm/@smithy/core
    constraint: ^3.43.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-crt/3.1197.0
    basis: declared
  - target: npm/@smithy/signature-v4
    constraint: ^5.7.6
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-crt/3.1197.0
    basis: declared
  - target: npm/@smithy/types
    constraint: ^4.21.0
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-crt/3.1197.0
    basis: declared
  - target: npm/tslib
    constraint: ^2.6.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-crt/3.1197.0
    basis: declared
---

The AWS SDK CRT signer delegates SigV4a signing to the AWS Common Runtime through its loader.
