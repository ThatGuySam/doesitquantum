---
schema_version: 3
description: This package supplies TypeScript declarations and constants for AWS SDK for JavaScript clients.
description_source: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/818465bb00b5ac4b51c4a91181e0d9ddcfac5d0a/packages-internal/types/package.json
latest_known_version: 3.975.3
latest_known_version_source: https://registry.npmjs.org/%40aws-sdk%2Ftypes/latest
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: types-or-data-only
  reason: The package exports client interfaces and constants, including types shared with Smithy.
aliases: []
registry: npm/@aws-sdk/types
id: "@aws-sdk/types"
name: "@aws-sdk/types"
kind: package
ecosystem: npm
vendor: AWS
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  note: The request handler export is a TypeScript type.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/818465bb00b5ac4b51c4a91181e0d9ddcfac5d0a/packages-internal/types/src/index.ts
      title: AWS SDK types 3.975.3 request types
      published: null
      accessed: 2026-12-29
      quote: |-
        export { RequestHandlerProtocol } from "./transfer";
        export type { RequestContext, RequestHandler, RequestHandlerMetadata, RequestHandlerOutput } from "./transfer";
signatures:
  status: not-applicable
  note: The signing exports declare interfaces for use by other packages.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/818465bb00b5ac4b51c4a91181e0d9ddcfac5d0a/packages-internal/types/src/index.ts
      title: AWS SDK types 3.975.3 signing types
      published: null
      accessed: 2026-12-29
      quote: |-
        export type {
          DateInput,
          EventSigner,
          EventSigningArguments,
          FormattedEvent,
          MessageSigner,
          RequestSigningArguments,
          RequestPresigner,
          RequestPresigningArguments,
          RequestSigner,
          SignableMessage,
          SignedMessage,
          SigningArguments,
          StringSigner,
        } from "./signature";
summary: The SDK uses these declarations to describe request handlers and signers. The implementing code belongs to the client and its providers.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: npm/@smithy/types
    constraint: ^4.22.0
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Ftypes/3.975.3
    basis: declared
  - target: npm/tslib
    constraint: ^2.6.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Ftypes/3.975.3
    basis: declared
---

The SDK uses these declarations to describe request handlers and signers. The implementing code belongs to the client and its providers.
