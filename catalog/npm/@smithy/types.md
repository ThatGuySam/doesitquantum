---
schema_version: 3
description: This package provides TypeScript interfaces and configuration helpers for generated Smithy clients.
description_source: https://raw.githubusercontent.com/smithy-lang/smithy-typescript/17b70cb44af308c40ff0588052f121664413afe9/packages/types/README.md
latest_known_version: 4.22.0
latest_known_version_source: https://registry.npmjs.org/%40smithy%2Ftypes/latest
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-29
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The package declares handler and signer types and stores checksum configuration locally.
aliases: []
registry: npm/@smithy/types
id: "@smithy/types"
name: "@smithy/types"
kind: package
ecosystem: npm
vendor: AWS Smithy Team
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  note: RequestHandler declares the transport interface. The client supplies its implementation.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/smithy-lang/smithy-typescript/17b70cb44af308c40ff0588052f121664413afe9/packages/types/src/index.ts
      title: Smithy types 4.22.0 request declarations
      published: null
      accessed: 2026-12-29
      quote: |-
        export { RequestHandlerProtocol } from "./transfer";
        export type { RequestContext, RequestHandler, RequestHandlerMetadata, RequestHandlerOutput } from "./transfer";
    - url: https://raw.githubusercontent.com/smithy-lang/smithy-typescript/17b70cb44af308c40ff0588052f121664413afe9/packages/types/src/transfer.ts
      title: Smithy types 4.22.0 request handler interface
      published: null
      accessed: 2026-12-29
      quote: export interface RequestHandler<RequestType, ResponseType, HandlerOptions = {}> {
signatures:
  status: not-applicable
  note: The package exports RequestSigner as a type.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/smithy-lang/smithy-typescript/17b70cb44af308c40ff0588052f121664413afe9/packages/types/src/index.ts
      title: Smithy types 4.22.0 signature types
      published: null
      accessed: 2026-12-29
      quote: |-
        export type {
          DateInput,
          EventSigner,
          EventSigningArguments,
          EventStreamRequestScopedCredentials,
          FormattedEvent,
          MessageSigner,
          MessageSigningArguments,
          RequestPresigner,
          RequestPresigningArguments,
          RequestSigner,
          RequestSigningArguments,
          SignableMessage,
          SignedMessage,
          SigningArguments,
          StringSigner,
        } from "./signature";
summary: The handler and signer exports describe interfaces. The runtime helpers collect checksum settings for a client.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: npm/tslib
    constraint: ^2.6.2
    usage: runtime
    source: https://registry.npmjs.org/%40smithy%2Ftypes/4.22.0
    basis: declared
---

The handler and signer exports describe interfaces. The runtime helpers collect checksum settings for a client.
