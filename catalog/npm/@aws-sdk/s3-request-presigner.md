---
schema_version: 3
description: This AWS SDK package generates signed URLs for Amazon S3 requests.
description_source: https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/Package/-aws-sdk-s3-request-presigner/
latest_known_version: 3.1197.0
latest_known_version_source: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner/latest
latest_known_version_checked: 2026-12-24
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/@aws-sdk/s3-request-presigner
dependencies:
  - target: npm/@aws-sdk/core
    constraint: ^3.982.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner/3.1197.0
    basis: declared
  - target: npm/@aws-sdk/signature-v4-multi-region
    constraint: ^3.996.53
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner/3.1197.0
    basis: declared
  - target: npm/@aws-sdk/types
    constraint: ^3.975.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner/3.1197.0
    basis: declared
  - target: npm/@smithy/core
    constraint: ^3.43.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner/3.1197.0
    basis: declared
  - target: npm/@smithy/types
    constraint: ^4.21.0
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner/3.1197.0
    basis: declared
  - target: npm/tslib
    constraint: ^2.6.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fs3-request-presigner/3.1197.0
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
summary: S3 request presigning depends on the configured signer. The reviewed Node.js all-region call with the AWS CRT uses ECDSA P-256.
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
  - id: s3-all-region-crt-1
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/s3-request-presigner/src/presigner.ts
    title: S3 request presigner 3.1197.0 signer options
    published: null
    accessed: '2026-12-29'
    quote: "...options,\n    };\n    this.signer = new SignatureV4MultiRegion(resolvedOptions);"
  - id: s3-all-region-crt-2
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/s3-request-presigner/src/presigner.ts
    title: AWS SDK 3.1197.0 S3RequestPresigner
    published: null
    accessed: '2026-12-29'
    quote: "return this.signer.presign(requestToSign, {\n      expiresIn: 900,\n      unsignableHeaders,\n      unhoistableHeaders,\n      ...options,"
  - id: s3-all-region-crt-3
    url: https://registry.npmjs.org/@aws-sdk%2Fs3-request-presigner/3.1197.0
    title: S3 request presigner 3.1197.0 multi-region dependency
    published: null
    accessed: '2026-12-29'
    quote: '"@aws-sdk/signature-v4-multi-region":"^3.996.53"'
  - id: s3-all-region-crt-4
    url: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
    title: Multi-region signer 3.996.53 all-region presign dispatch
    published: null
    accessed: '2026-12-29'
    quote: "if (options.signingRegion === \"*\") {\n            const signer = this.getSigv4aSigner();\n            const CrtSignerV4 = signatureV4CrtContainer.CrtSignerV4;\n            if (CrtSignerV4 && signer instanceof CrtSignerV4) {\n                return signer.presign(originalRequest, options);"
  - id: s3-all-region-crt-5
    url: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
    title: Multi-region signer 3.996.53 cached Node.js signer selection
    published: null
    accessed: '2026-12-29'
    quote: "if (!this.sigv4aSigner) {\n            const CrtSignerV4 = signatureV4CrtContainer.CrtSignerV4;\n            const JsSigV4aSigner = signatureV4aContainer.SignatureV4a;\n            if (this.signerOptions.runtime === \"node\") {"
  - id: s3-all-region-crt-6
    url: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
    title: Multi-region signer 3.996.53 CRT algorithm selection
    published: null
    accessed: '2026-12-29'
    quote: "if (CrtSignerV4 && typeof CrtSignerV4 === \"function\") {\n                    this.sigv4aSigner = new CrtSignerV4({\n                        ...this.signerOptions,\n                        signingAlgorithm: 1,\n                    });"
  - id: s3-all-region-crt-7
    url: https://raw.githubusercontent.com/awslabs/aws-crt-nodejs/v1.33.6/lib/native/auth.ts
    title: aws-crt 1.33.6 asymmetric signing algorithm identifier
    published: null
    accessed: '2026-12-29'
    quote: "export enum AwsSigningAlgorithm {\n    /** Use the Aws signature version 4 signing process to sign the request */\n    SigV4,\n\n    /** Use the Aws signature version 4 Asymmetric signing process to sign the request */\n    SigV4Asymmetric\n}"
  - id: s3-all-region-crt-8
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/index.ts
    title: AWS SDK 3.1197.0 CRT signer registration
    published: null
    accessed: '2026-12-29'
    quote: signatureV4CrtContainer.CrtSignerV4 = CrtSignerV4;
  - id: s3-all-region-crt-9
    url: https://registry.npmjs.org/@aws-sdk%2Fsignature-v4-crt/3.1197.0
    title: CRT signer 3.1197.0 loader range
    published: null
    accessed: '2026-12-29'
    quote: '"@aws-sdk/crt-loader":"^3.972.95"'
  - id: s3-all-region-crt-10
    url: https://registry.npmjs.org/@aws-sdk%2Fcrt-loader/3.972.95
    title: CRT loader 3.972.95 native package range
    published: null
    accessed: '2026-12-29'
    quote: '"aws-crt":"^1.31.0"'
  - id: s3-all-region-crt-11
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages-internal/crt-loader/src/index.ts
    title: AWS SDK 3.1197.0 CRT loader exports
    published: null
    accessed: '2026-12-29'
    quote: export * from "aws-crt"
  - id: s3-all-region-crt-12
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/CrtSignerV4.ts
    title: AWS SDK 3.1197.0 CrtSignerV4 request signing
    published: null
    accessed: '2026-12-29'
    quote: 'algorithm: this.signingAlgorithm,'
  - id: s3-all-region-crt-13
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/CrtSignerV4.ts
    title: AWS SDK 3.1197.0 CrtSignerV4 request signing
    published: null
    accessed: '2026-12-29'
    quote: return await crtAuth.aws_sign_request(request, crtConfig);
  - id: s3-all-region-crt-14
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/CrtSignerV4.spec.ts
    title: AWS SDK 3.1197.0 SigV4a signing and presigning tests
    published: null
    accessed: '2026-12-29'
    quote: 'signingAlgorithm: crtAuth.AwsSigningAlgorithm.SigV4Asymmetric,'
  - id: s3-all-region-crt-15
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/CrtSignerV4.spec.ts
    title: AWS SDK 3.1197.0 SigV4a signing and presigning tests
    published: null
    accessed: '2026-12-29'
    quote: expect(query![ALGORITHM_QUERY_PARAM]).toEqual(ALGORITHM_IDENTIFIER_V4A);
  - id: s3-all-region-crt-16
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/constants.ts
    title: AWS SDK 3.1197.0 SigV4a algorithm identifier
    published: null
    accessed: '2026-12-29'
    quote: export const ALGORITHM_IDENTIFIER_V4A = "AWS4-ECDSA-P256-SHA256";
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
  - id: s3-all-region-crt
    label: S3 all-region presigning with the AWS CRT
    operation: token-signing
    plane: data
    roles:
      - local
    role_coverage: complete
    applies_when: The application uses S3RequestPresigner 3.1197.0 in Node.js. Set runtime to "node" at construction and signingRegion to "*" on presign. Register the CRT signer in the same multi-region 3.996.53 module before signer resolution. The reviewed stack uses CRT signer 3.1197.0, loader 3.972.95 and aws-crt 1.33.6.
    role_source_refs:
      - s3-all-region-crt-1
      - s3-all-region-crt-2
    claims:
      - role: local
        capability: signatures
        status: not-pq
        basis: primary
        algorithm: ECDSA P-256
        since_version: null
        note: The selected SigV4a path signs the request with ECDSA P-256 and SHA-256. This assessment covers only that signer and configuration.
        source_refs:
          - s3-all-region-crt-1
          - s3-all-region-crt-2
          - s3-all-region-crt-3
          - s3-all-region-crt-4
          - s3-all-region-crt-5
          - s3-all-region-crt-6
          - s3-all-region-crt-7
          - s3-all-region-crt-8
          - s3-all-region-crt-9
          - s3-all-region-crt-10
          - s3-all-region-crt-11
          - s3-all-region-crt-12
          - s3-all-region-crt-13
          - s3-all-region-crt-14
          - s3-all-region-crt-15
          - s3-all-region-crt-16
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

S3 request presigning depends on the configured signer. The reviewed Node.js all-region call with the AWS CRT uses ECDSA P-256.
