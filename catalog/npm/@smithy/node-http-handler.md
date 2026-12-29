---
schema_version: 3
description: The Smithy Node HTTP handler uses the Node HTTPS request API for HTTPS.
description_source: https://raw.githubusercontent.com/smithy-lang/smithy-typescript/main/packages/node-http-handler/src/node-http-handler.ts
latest_known_version: 4.14.2
latest_known_version_source: https://registry.npmjs.org/%40smithy%2Fnode-http-handler/latest
latest_known_version_checked: 2026-12-13
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The Smithy Node HTTP handler uses the Node HTTPS request API for HTTPS.
  phase: runtime
aliases: []
registry: npm/@smithy/node-http-handler
id: "@smithy/node-http-handler"
name: Smithy Node HTTP handler
kind: package
ecosystem: npm
vendor: Smithy project
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/smithy-lang/smithy-typescript/main/packages/node-http-handler/src/node-http-handler.ts
      title: Smithy Node HTTP handler upstream source
      published: null
      accessed: 2026-12-10
      quote: const requestFunc = isSSL ? node_https.request
signatures:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/smithy-lang/smithy-typescript/main/packages/node-http-handler/src/node-http-handler.ts
      title: Smithy Node HTTP handler upstream source
      published: null
      accessed: 2026-12-10
      quote: const requestFunc = isSSL ? node_https.request
summary: The Smithy Node HTTP handler uses the Node HTTPS request API for HTTPS.
last_verified: 2026-12-10
confidence: primary
dependencies:
  - target: npm/@smithy/core
    constraint: ^3.39.0
    usage: runtime
    source: https://registry.npmjs.org/%40smithy%2Fnode-http-handler/4.14.2
    basis: declared
  - target: npm/@smithy/types
    constraint: ^4.20.0
    usage: runtime
    source: https://registry.npmjs.org/%40smithy%2Fnode-http-handler/4.14.2
    basis: declared
  - target: npm/tslib
    constraint: ^2.6.2
    usage: runtime
    source: https://registry.npmjs.org/%40smithy%2Fnode-http-handler/4.14.2
    basis: declared
  - target: runtime/nodejs
    basis: declared
    phase: runtime
    usage: possible
    constraint: Node HTTPS request path in the installed handler
    source: https://raw.githubusercontent.com/smithy-lang/smithy-typescript/main/packages/node-http-handler/src/node-http-handler.ts
scope_sources:
  - id: smith1
    url: https://raw.githubusercontent.com/smithy-lang/smithy-typescript/@smithy/node-http-handler@4.14.2/packages/node-http-handler/src/node-http-handler.ts
    title: Smithy Node handler 4.14.2 request path
    published: null
    accessed: 2026-12-29
    quote: const isSSL = request.protocol === "https:";
  - id: smith2
    url: https://raw.githubusercontent.com/smithy-lang/smithy-typescript/@smithy/node-http-handler@4.14.2/packages/node-http-handler/src/node-http-handler.ts
    title: Smithy Node handler 4.14.2 request path
    published: null
    accessed: 2026-12-29
    quote: "const requestFunc = isSSL ? node_https.request : hRequest!;"
  - id: smithhttps1
    url: https://raw.githubusercontent.com/smithy-lang/smithy-typescript/@smithy/node-http-handler@4.14.2/packages/node-http-handler/src/node-https.ts
    title: Smithy Node handler 4.14.2 HTTPS import
    published: null
    accessed: 2026-12-29
    quote: import node_https from "node:https";
  - id: smithmeta1
    url: https://raw.githubusercontent.com/smithy-lang/smithy-typescript/@smithy/node-http-handler@4.14.2/packages/node-http-handler/package.json
    title: Smithy Node handler 4.14.2 engine requirement
    published: null
    accessed: 2026-12-29
    quote: |-
      "engines": {
          "node": ">=18.0.0"
        }
headline_scope: node-https
scopes:
  - id: node-https
    label: Smithy Node HTTPS client
    operation: tls
    plane: data
    applies_when: NodeHttpHandler 4.14.2 sends an HTTPS request with the standard Node.js transport.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - smith1
      - smith2
      - smithhttps1
      - smithmeta1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs:
          - smith1
          - smith2
          - smithhttps1
          - smithmeta1
        note: The engine minimum does not identify the TLS library, agent settings or peer groups.
      - role: client
        capability: signatures
        status: unknown
        source_refs:
          - smith1
          - smith2
          - smithhttps1
          - smithmeta1
        note: The Node.js HTTPS agent, certificate chain and peer determine TLS authentication.
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: client-exchange
        role: client
        capability: key_exchange
        group: tls
        target: runtime/nodejs
        version_constraint: ">=18.0.0"
        applies_when: NodeHttpHandler 4.14.2 sends an HTTPS request with the standard Node.js transport.
        feature: Smithy Node HTTPS client
        source_refs:
          - smith1
          - smith2
          - smithhttps1
          - smithmeta1
        selection: selected
        evaluation:
          status: unresolved
          note: The engine minimum does not identify the TLS library, agent settings or peer groups.
      - id: client-authentication
        role: client
        capability: signatures
        group: tls
        target: runtime/nodejs
        version_constraint: ">=18.0.0"
        applies_when: NodeHttpHandler 4.14.2 sends an HTTPS request with the standard Node.js transport.
        feature: Smithy Node HTTPS client
        source_refs:
          - smith1
          - smith2
          - smithhttps1
          - smithmeta1
        selection: selected
        evaluation:
          status: unresolved
          note: The Node.js HTTPS agent, certificate chain and peer determine TLS authentication.
---

The Smithy Node HTTP handler uses the Node HTTPS request API for HTTPS.
