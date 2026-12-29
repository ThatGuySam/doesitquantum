---
schema_version: 3
description: Smithy core provides shared middleware and request handling for generated clients.
description_source: https://raw.githubusercontent.com/smithy-lang/smithy-typescript/17b70cb44af308c40ff0588052f121664413afe9/packages/core/README.md
latest_known_version: 3.44.0
latest_known_version_source: https://registry.npmjs.org/%40smithy%2Fcore/latest
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: direct
  reason: Smithy core supports a network lookup for the host region and dispatches client requests through a configured handler.
  phase: runtime
aliases: []
registry: npm/@smithy/core
id: "@smithy/core"
name: "@smithy/core"
kind: package
ecosystem: npm
vendor: AWS Smithy Team
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  note: The handler and endpoint determine whether the command uses TLS and which settings apply.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/smithy-lang/smithy-typescript/17b70cb44af308c40ff0588052f121664413afe9/packages/core/src/submodules/client/smithy-client/command.ts
      title: Smithy core 3.44.0 configured request handler
      published: null
      accessed: 2026-12-29
      quote: const { requestHandler } = configuration;
    - url: https://raw.githubusercontent.com/smithy-lang/smithy-typescript/17b70cb44af308c40ff0588052f121664413afe9/packages/core/src/submodules/client/smithy-client/command.ts
      title: Smithy core 3.44.0 command dispatch
      published: null
      accessed: 2026-12-29
      quote: |-
        return stack.resolve(
              (request: FinalizeHandlerArguments<any>) => requestHandler.handle(request.request as HttpRequest, requestOptions),
              handlerExecutionContext
            );
signatures:
  status: unknown
  note: The selected authentication scheme supplies the signer.
  since_version: null
  algorithm: null
  sources:
    - url: https://raw.githubusercontent.com/smithy-lang/smithy-typescript/17b70cb44af308c40ff0588052f121664413afe9/packages/core/src/legacy-root-exports/middleware-http-signing/httpSigningMiddleware.ts
      title: Smithy core 3.44.0 HTTP signing middleware
      published: null
      accessed: 2026-12-29
      quote: |-
        const {
              httpAuthOption: { signingProperties = {} },
              identity,
              signer,
            } = scheme;
            const output = await next({
              ...args,
              request: await signer.sign(args.request, identity, signingProperties),
summary: Commands use the configured request handler. HTTP signing middleware calls the signer selected by the authentication scheme.
last_verified: 2026-12-29
confidence: primary
dependencies:
  - target: npm/@smithy/types
    constraint: ^4.22.0
    usage: runtime
    source: https://registry.npmjs.org/%40smithy%2Fcore/3.44.0
    basis: declared
  - target: npm/tslib
    constraint: ^2.6.2
    usage: runtime
    source: https://registry.npmjs.org/%40smithy%2Fcore/3.44.0
    basis: declared
---

Commands use the configured request handler. HTTP signing middleware calls the signer selected by the authentication scheme.
