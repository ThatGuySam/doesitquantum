---
schema_version: 3
description: This package shares request processing and authentication code across AWS SDK for JavaScript clients.
description_source: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/818465bb00b5ac4b51c4a91181e0d9ddcfac5d0a/packages-internal/core/README.md
latest_known_version: 3.982.5
latest_known_version_source: https://registry.npmjs.org/%40aws-sdk%2Fcore/latest
latest_known_version_checked: 2026-12-31
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: dependency
  reason: The SigV4a adapter delegates request signing to the signer supplied by the SDK configuration.
  phase: runtime
aliases: []
registry: npm/@aws-sdk/core
id: "@aws-sdk/core"
name: AWS SDK for JavaScript v3 core
kind: package
ecosystem: npm
vendor: AWS
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  note: The adapter receives and returns an HTTP request. The client controls transport.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/818465bb00b5ac4b51c4a91181e0d9ddcfac5d0a/packages-internal/core/src/submodules/httpAuthSchemes/aws_sdk/AwsSdkSigV4ASigner.ts
      title: AWS SDK core 3.982.3 request adapter
      published: null
      accessed: 2026-12-29
      quote: |-
        async sign(
            httpRequest: IHttpRequest,
            identity: AwsCredentialIdentity,
            signingProperties: Record<string, unknown>
          ): Promise<IHttpRequest> {
signatures:
  status: not-applicable
  note: The adapter calls the configured signer for SigV4a.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/818465bb00b5ac4b51c4a91181e0d9ddcfac5d0a/packages-internal/core/src/submodules/httpAuthSchemes/aws_sdk/AwsSdkSigV4ASigner.ts
      title: AWS SDK core 3.982.3 SigV4a signer adapter
      published: null
      accessed: 2026-12-29
      quote: |-
        * Note: this is not a signing algorithm implementation. The sign method
         * accepts the real signer as an input parameter.
         */
        export class AwsSdkSigV4ASigner extends AwsSdkSigV4Signer {
    - url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/818465bb00b5ac4b51c4a91181e0d9ddcfac5d0a/packages-internal/core/src/submodules/httpAuthSchemes/aws_sdk/AwsSdkSigV4ASigner.ts
      title: AWS SDK core 3.982.3 HTTP request signing
      published: null
      accessed: 2026-12-29
      quote: |-
        const signedRequest = await signer.sign(httpRequest, {
              signingDate: noSkewCorrection ? new Date() : getSkewCorrectedDate(config.systemClockOffset),
              signingRegion: multiRegionOverride,
              signingService: signingName,
            });
    - url: https://registry.npmjs.org/%40aws-sdk%2Fcore/3.982.5
      title: AWS SDK core 3.982.5 on npm
      published: null
      accessed: 2026-12-31
      quote: "\"version\":\"3.982.5\""
    - url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/384b6117f2b034e11676b7a2952da8960afa1c30/packages-internal/core/src/submodules/httpAuthSchemes/aws_sdk/AwsSdkSigV4ASigner.ts
      title: AWS SigV4a signing arguments
      published: null
      accessed: 2026-12-31
      quote: "const signedRequest = await signer.sign(httpRequest, signingArguments);"
summary: The SigV4a adapter returns a signed HTTP request. The configured signer determines its signature, and sending the request is a separate step.
last_verified: 2026-12-31
confidence: primary
dependencies:
  - target: npm/@aws-sdk/types
    constraint: ^3.975.3
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fcore/3.982.5
    basis: declared
  - target: npm/@aws-sdk/xml-builder
    constraint: ^3.972.47
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fcore/3.982.5
    basis: declared
  - target: npm/@aws/lambda-invoke-store
    constraint: ^0.3.0
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fcore/3.982.5
    basis: declared
  - target: npm/@smithy/core
    constraint: ^3.44.0
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fcore/3.982.5
    basis: declared
  - target: npm/@smithy/signature-v4
    constraint: ^5.8.0
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fcore/3.982.5
    basis: declared
  - target: npm/@smithy/types
    constraint: ^4.22.0
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fcore/3.982.5
    basis: declared
  - target: npm/bowser
    constraint: ^2.15.0
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fcore/3.982.5
    basis: declared
  - target: npm/tslib
    constraint: ^2.6.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fcore/3.982.5
    basis: declared
---

The SigV4a adapter returns a signed HTTP request. The configured signer determines its signature, and sending the request is a separate step.
