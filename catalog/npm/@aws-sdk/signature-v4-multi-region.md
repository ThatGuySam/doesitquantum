---
schema_version: 3
description: The multi-region presigner uses the optional AWS CRT signer for an all-region SigV4a request.
description_source: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
latest_known_version: 3.996.56
latest_known_version_source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-multi-region/latest
latest_known_version_checked: 2027-01-01
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: The multi-region presigner uses the optional AWS CRT signer for an all-region SigV4a request.
aliases: []
registry: npm/@aws-sdk/signature-v4-multi-region
id: "@aws-sdk/signature-v4-multi-region"
name: AWS SDK multi-region request signer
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
    - url: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
      title: AWS SDK multi-region signer 3.996.53 published implementation
      published: null
      accessed: '2026-12-10'
      quote: presign with signingRegion '*' is only supported when using the CRT dependency @aws-sdk/signature-v4-crt.
    - id: presign-1
      url: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
      title: AWS SDK multi-region signer 3.996.53 SignatureV4MultiRegion.d.ts
      published: null
      accessed: '2026-12-29'
      quote: 'presign(originalRequest: HttpRequest, options?: RequestPresigningArguments): Promise<HttpRequest>;'
    - id: presign-2
      url: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
      title: AWS SDK multi-region signer 3.996.53 SignatureV4MultiRegion.js
      published: null
      accessed: '2026-12-29'
      quote: return signer.presign(originalRequest, options);
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Version 3.996.56 selects SigV4a when signingAlgorithm is sigv4a or signingRegion is *. The runtime and registered implementation determine the signer. The additional assessment covers only all-region presign with the Node.js CRT signer.
  sources:
    - url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1200.0/packages-internal/signature-v4-multi-region/src/SignatureV4MultiRegion.ts
      title: AWS SDK multi-region signer 3.996.56 SigV4a selection
      published: null
      accessed: 2027-01-01
      quote: "return options.signingAlgorithm === \"sigv4a\" || options.signingRegion === \"*\";"
    - url: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
      title: AWS SDK multi-region signer 3.996.53 published implementation
      published: null
      accessed: '2026-12-10'
      quote: presign with signingRegion '*' is only supported when using the CRT dependency @aws-sdk/signature-v4-crt.
summary: The multi-region presigner returns the request for the caller to send. The reviewed Node.js all-region path uses the registered CRT signer and ECDSA P-256.
last_verified: '2027-01-01'
confidence: primary
upstream_url: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
dependencies:
  - target: npm/@aws-sdk/core
    constraint: ^3.982.5
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-multi-region/3.996.56
    basis: declared
  - target: npm/@aws-sdk/signature-v4-crt
    constraint: When explicitly installed and registered for presign with signingRegion set to *
    usage: possible
    phase: runtime
    source: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
  - target: npm/@aws-sdk/types
    constraint: ^3.975.3
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-multi-region/3.996.56
    basis: declared
  - target: npm/@smithy/signature-v4
    constraint: ^5.8.0
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-multi-region/3.996.56
    basis: declared
  - target: npm/@smithy/types
    constraint: ^4.22.0
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-multi-region/3.996.56
    basis: declared
  - target: npm/tslib
    constraint: ^2.6.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fsignature-v4-multi-region/3.996.56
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
    applies_when: The application calls SignatureV4MultiRegion.presign in version 3.996.53.
    role_source_refs:
      - presign-1
      - presign-2
    claims:
      - role: local
        capability: key_exchange
        from_capability: key_exchange
        source_refs:
          - presign-1
          - presign-2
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
    applies_when: Set runtime to "node" at construction and signingRegion to "*" on presign. Register the CRT signer in the same multi-region 3.996.53 module before signer resolution. The reviewed stack uses CRT signer 3.1197.0, loader 3.972.95 and aws-crt 1.33.6.
    role_source_refs:
      - presign-1
      - presign-2
    claims:
      - role: local
        capability: key_exchange
        from_capability: key_exchange
        source_refs:
          - presign-1
          - presign-2
      - role: local
        capability: signatures
        status: not-pq
        basis: primary
        algorithm: ECDSA P-256
        since_version: null
        note: The selected SigV4a path signs the request with ECDSA P-256 and SHA-256. This assessment covers only that signer and configuration.
        source_refs:
          - region-sigv4a-1
          - region-sigv4a-2
          - region-sigv4a-3
          - region-sigv4a-4
          - region-sigv4a-5
          - region-sigv4a-6
          - region-sigv4a-7
          - region-sigv4a-8
          - region-sigv4a-9
          - region-sigv4a-10
          - region-sigv4a-11
          - region-sigv4a-12
          - region-sigv4a-13
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
scope_sources:
  - id: region-sigv4a-1
    url: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
    title: Multi-region signer 3.996.53 all-region presign dispatch
    published: null
    accessed: '2026-12-29'
    quote: "if (options.signingRegion === \"*\") {\n            const signer = this.getSigv4aSigner();\n            const CrtSignerV4 = signatureV4CrtContainer.CrtSignerV4;\n            if (CrtSignerV4 && signer instanceof CrtSignerV4) {\n                return signer.presign(originalRequest, options);"
  - id: region-sigv4a-2
    url: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
    title: Multi-region signer 3.996.53 cached Node.js signer selection
    published: null
    accessed: '2026-12-29'
    quote: "if (!this.sigv4aSigner) {\n            const CrtSignerV4 = signatureV4CrtContainer.CrtSignerV4;\n            const JsSigV4aSigner = signatureV4aContainer.SignatureV4a;\n            if (this.signerOptions.runtime === \"node\") {"
  - id: region-sigv4a-3
    url: https://registry.npmjs.org/@aws-sdk/signature-v4-multi-region/-/signature-v4-multi-region-3.996.53.tgz
    title: Multi-region signer 3.996.53 CRT algorithm selection
    published: null
    accessed: '2026-12-29'
    quote: "if (CrtSignerV4 && typeof CrtSignerV4 === \"function\") {\n                    this.sigv4aSigner = new CrtSignerV4({\n                        ...this.signerOptions,\n                        signingAlgorithm: 1,\n                    });"
  - id: region-sigv4a-4
    url: https://raw.githubusercontent.com/awslabs/aws-crt-nodejs/v1.33.6/lib/native/auth.ts
    title: aws-crt 1.33.6 asymmetric signing algorithm identifier
    published: null
    accessed: '2026-12-29'
    quote: "export enum AwsSigningAlgorithm {\n    /** Use the Aws signature version 4 signing process to sign the request */\n    SigV4,\n\n    /** Use the Aws signature version 4 Asymmetric signing process to sign the request */\n    SigV4Asymmetric\n}"
  - id: region-sigv4a-5
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/index.ts
    title: AWS SDK 3.1197.0 CRT signer registration
    published: null
    accessed: '2026-12-29'
    quote: signatureV4CrtContainer.CrtSignerV4 = CrtSignerV4;
  - id: region-sigv4a-6
    url: https://registry.npmjs.org/@aws-sdk%2Fsignature-v4-crt/3.1197.0
    title: CRT signer 3.1197.0 loader range
    published: null
    accessed: '2026-12-29'
    quote: '"@aws-sdk/crt-loader":"^3.972.95"'
  - id: region-sigv4a-7
    url: https://registry.npmjs.org/@aws-sdk%2Fcrt-loader/3.972.95
    title: CRT loader 3.972.95 native package range
    published: null
    accessed: '2026-12-29'
    quote: '"aws-crt":"^1.31.0"'
  - id: region-sigv4a-8
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages-internal/crt-loader/src/index.ts
    title: AWS SDK 3.1197.0 CRT loader exports
    published: null
    accessed: '2026-12-29'
    quote: export * from "aws-crt"
  - id: region-sigv4a-9
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/CrtSignerV4.ts
    title: AWS SDK 3.1197.0 CrtSignerV4 request signing
    published: null
    accessed: '2026-12-29'
    quote: 'algorithm: this.signingAlgorithm,'
  - id: region-sigv4a-10
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/CrtSignerV4.ts
    title: AWS SDK 3.1197.0 CrtSignerV4 request signing
    published: null
    accessed: '2026-12-29'
    quote: return await crtAuth.aws_sign_request(request, crtConfig);
  - id: region-sigv4a-11
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/CrtSignerV4.spec.ts
    title: AWS SDK 3.1197.0 SigV4a signing and presigning tests
    published: null
    accessed: '2026-12-29'
    quote: 'signingAlgorithm: crtAuth.AwsSigningAlgorithm.SigV4Asymmetric,'
  - id: region-sigv4a-12
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/CrtSignerV4.spec.ts
    title: AWS SDK 3.1197.0 SigV4a signing and presigning tests
    published: null
    accessed: '2026-12-29'
    quote: expect(query![ALGORITHM_QUERY_PARAM]).toEqual(ALGORITHM_IDENTIFIER_V4A);
  - id: region-sigv4a-13
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1197.0/packages/signature-v4-crt/src/constants.ts
    title: AWS SDK 3.1197.0 SigV4a algorithm identifier
    published: null
    accessed: '2026-12-29'
    quote: export const ALGORITHM_IDENTIFIER_V4A = "AWS4-ECDSA-P256-SHA256";
---

The multi-region presigner returns the request for the caller to send. The reviewed Node.js all-region path uses the registered CRT signer and ECDSA P-256.
