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
  status: not-applicable
  algorithm: null
  since_version: null
  note: The local signing step returns an HTTP request to the caller. Transport and credential retrieval are separate operations.
  sources:
    - url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1188.0/packages/signature-v4-crt/src/CrtSignerV4.ts
      title: AWS SDK CRT signer source
      published: null
      accessed: '2026-12-10'
      quote: import { auth as crtAuth, http as crtHttp, io as crtIO } from "@aws-sdk/crt-loader";
    - url: https://registry.npmjs.org/@aws-sdk%2Fsignature-v4-crt/3.1189.0
      title: AWS SDK CRT signer 3.1189.0 npm record
      published: null
      accessed: '2026-12-12'
      quote: '"version":"3.1189.0"'
    - id: crt-request-1
      url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/CrtSignerV4.ts
      title: AWS SDK 3.1197.0 CrtSignerV4 request signing
      published: null
      accessed: '2026-12-29'
      quote: CrtSignerV4 only supports signing/presigning the request.
    - id: crt-request-2
      url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/CrtSignerV4.ts
      title: AWS SDK 3.1197.0 CrtSignerV4 request signing
      published: null
      accessed: '2026-12-29'
      quote: 'public async sign(toSign: HttpRequest, options?: RequestSigningArguments): Promise<HttpRequest>'
    - id: crt-request-3
      url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/CrtSignerV4.ts
      title: CRT signer 3.1197.0 returned presigned request
      published: null
      accessed: '2026-12-29'
      quote: "request.query = this.getQueryParam(crtSignedRequest.path);\n    return request;"
    - id: crt-request-4
      url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/CrtSignerV4.ts
      title: CRT signer 3.1197.0 returned signed request
      published: null
      accessed: '2026-12-29'
      quote: "request.headers = crtSignedRequest.headers._flatten().reduce((acc, [key, value]) => ({ ...acc, [key]: value }), {});\n    return request;"
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The caller chooses the signing mode. The reviewed SigV4a path uses ECDSA P-256. The general signing assessment stays open.
  sources:
    - url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1188.0/packages/signature-v4-crt/src/CrtSignerV4.ts
      title: AWS SDK CRT signer source
      published: null
      accessed: '2026-12-10'
      quote: import { auth as crtAuth, http as crtHttp, io as crtIO } from "@aws-sdk/crt-loader";
    - url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1188.0/packages/signature-v4-crt/src/CrtSignerV4.ts
      title: AWS SDK native signing call
      published: null
      accessed: '2026-12-10'
      quote: return await crtAuth.aws_sign_request(request, crtConfig);
summary: CrtSignerV4 returns a signed request to the application. Selecting SigV4a uses ECDSA P-256. The default is SigV4.
last_verified: '2026-12-29'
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
headline_scope: request-signing
scopes:
  - id: request-signing
    label: Local request preparation
    operation: token-signing
    plane: data
    roles:
      - local
    role_coverage: complete
    applies_when: The application calls CrtSignerV4.sign or CrtSignerV4.presign in version 3.1197.0.
    role_source_refs:
      - crt-request-1
      - crt-request-2
      - crt-request-3
      - crt-request-4
    claims:
      - role: local
        capability: key_exchange
        from_capability: key_exchange
        source_refs:
          - crt-request-1
          - crt-request-2
          - crt-request-3
          - crt-request-4
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: sigv4a-crt
    label: SigV4a request signing with the AWS CRT
    operation: token-signing
    plane: data
    roles:
      - local
    role_coverage: complete
    applies_when: The caller explicitly selects SigV4Asymmetric instead of the SigV4 constructor default. The reviewed stack uses CRT signer 3.1197.0, loader 3.972.95 and aws-crt 1.33.6.
    role_source_refs:
      - crt-request-1
      - crt-request-2
      - crt-request-3
      - crt-request-4
    claims:
      - role: local
        capability: key_exchange
        from_capability: key_exchange
        source_refs:
          - crt-request-1
          - crt-request-2
          - crt-request-3
          - crt-request-4
      - role: local
        capability: signatures
        status: not-pq
        basis: primary
        algorithm: ECDSA P-256
        since_version: null
        note: The selected SigV4a path signs the request with ECDSA P-256 and SHA-256. This assessment covers only that signer and configuration.
        source_refs:
          - crt-sigv4a-1
          - crt-sigv4a-2
          - crt-sigv4a-3
          - crt-sigv4a-4
          - crt-sigv4a-5
          - crt-sigv4a-6
          - crt-sigv4a-7
          - crt-sigv4a-8
          - crt-sigv4a-9
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
scope_sources:
  - id: crt-sigv4a-1
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/CrtSignerV4.ts
    title: AWS SDK 3.1197.0 CrtSignerV4 request signing
    published: null
    accessed: '2026-12-29'
    quote: signingAlgorithm = crtAuth.AwsSigningAlgorithm.SigV4,
  - id: crt-sigv4a-2
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/CrtSignerV4.ts
    title: AWS SDK 3.1197.0 CrtSignerV4 request signing
    published: null
    accessed: '2026-12-29'
    quote: 'algorithm: this.signingAlgorithm,'
  - id: crt-sigv4a-3
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/CrtSignerV4.ts
    title: AWS SDK 3.1197.0 CrtSignerV4 request signing
    published: null
    accessed: '2026-12-29'
    quote: return await crtAuth.aws_sign_request(request, crtConfig);
  - id: crt-sigv4a-4
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/CrtSignerV4.spec.ts
    title: AWS SDK 3.1197.0 SigV4a signing and presigning tests
    published: null
    accessed: '2026-12-29'
    quote: 'signingAlgorithm: crtAuth.AwsSigningAlgorithm.SigV4Asymmetric,'
  - id: crt-sigv4a-5
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/CrtSignerV4.spec.ts
    title: AWS SDK 3.1197.0 SigV4a signing and presigning tests
    published: null
    accessed: '2026-12-29'
    quote: expect(query![ALGORITHM_QUERY_PARAM]).toEqual(ALGORITHM_IDENTIFIER_V4A);
  - id: crt-sigv4a-6
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/constants.ts
    title: AWS SDK 3.1197.0 SigV4a algorithm identifier
    published: null
    accessed: '2026-12-29'
    quote: export const ALGORITHM_IDENTIFIER_V4A = "AWS4-ECDSA-P256-SHA256";
  - id: crt-sigv4a-7
    url: https://registry.npmjs.org/@aws-sdk%2Fsignature-v4-crt/3.1197.0
    title: CRT signer 3.1197.0 loader range
    published: null
    accessed: '2026-12-29'
    quote: '"@aws-sdk/crt-loader":"^3.972.95"'
  - id: crt-sigv4a-8
    url: https://registry.npmjs.org/@aws-sdk%2Fcrt-loader/3.972.95
    title: CRT loader 3.972.95 native package range
    published: null
    accessed: '2026-12-29'
    quote: '"aws-crt":"^1.31.0"'
  - id: crt-sigv4a-9
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages-internal/crt-loader/src/index.ts
    title: AWS SDK 3.1197.0 CRT loader exports
    published: null
    accessed: '2026-12-29'
    quote: export * from "aws-crt"
---

CrtSignerV4 returns a signed request to the application. Selecting SigV4a uses ECDSA P-256. The default is SigV4.
