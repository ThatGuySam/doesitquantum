---
schema_version: 3
description: GRPC Library for Node - pure JS implementation.
description_source: https://registry.npmjs.org/@grpc%2Fgrpc-js/latest
latest_known_version: 1.14.7
latest_known_version_source: https://registry.npmjs.org/@grpc%2Fgrpc-js/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/@grpc/grpc-js
id: "@grpc/grpc-js"
name: "@grpc/grpc-js"
kind: "package"
ecosystem: "npm"
vendor: "grpc"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The JavaScript transport creates TLS contexts with Node.js. The runtime and credentials determine the negotiated algorithm."
  sources:
    - url: "https://raw.githubusercontent.com/grpc/grpc-node/master/packages/grpc-js/src/channel-credentials.ts"
      title: "gRPC-JS TLS credentials source"
      published: null
      accessed: "2026-12-03"
      quote: "const secureContext = createSecureContext({"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The JavaScript transport creates TLS contexts with Node.js. The runtime and credentials determine the negotiated algorithm."
  sources:
    - url: "https://raw.githubusercontent.com/grpc/grpc-node/master/packages/grpc-js/src/channel-credentials.ts"
      title: "gRPC-JS TLS credentials source"
      published: null
      accessed: "2026-12-03"
      quote: "const secureContext = createSecureContext({"
summary: "TLS inherits its groups and authentication from the configured Node.js TLS transport."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/grpc/grpc-node/master/packages/grpc-js/src/channel-credentials.ts
    title: gRPC-JS TLS credentials source
    published: null
    accessed: 2026-12-03
    quote: const secureContext = createSecureContext({
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/grpc/grpc-node/master/packages/grpc-js/src/channel-credentials.ts
    title: gRPC-JS TLS credentials source
    published: null
    accessed: 2026-12-03
    quote: const secureContext = createSecureContext({
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/grpc/grpc-node/@grpc/grpc-js@1.14.7/packages/grpc-js/src/channel-credentials.ts
    title: gRPC Node secure channel
    published: null
    accessed: 2026-12-10
    quote: createSecureContext
scopes:
  - id: tls
    label: gRPC TLS transport
    operation: tls
    plane: data
    applies_when: TLS inherits its groups and authentication from the configured Node.js TLS transport.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: The JavaScript transport creates TLS contexts with Node.js. The runtime and credentials determine the negotiated algorithm.
        source_refs:
          - key-exchange-1
      - role: server
        capability: key_exchange
        status: unknown
        note: The JavaScript transport creates TLS contexts with Node.js. The runtime and credentials determine the negotiated algorithm.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: gRPC Node secure channel
    operation: tls
    plane: data
    applies_when: Channel configured with grpc-js TLS credentials.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: runtime/nodejs
        version_constraint: Node.js TLS implementation
        applies_when: Channel configured with grpc-js TLS credentials.
        feature: gRPC Node secure channel
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: runtime/nodejs
        version_constraint: Node.js TLS implementation
        applies_when: Channel configured with grpc-js TLS credentials.
        feature: gRPC Node secure channel
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: npm/@grpc/proto-loader
    constraint: ^0.8.0
    usage: runtime
    source: https://registry.npmjs.org/%40grpc%2Fgrpc-js/1.14.7
    basis: declared
  - target: npm/@js-sdsl/ordered-map
    constraint: ^4.4.2
    usage: runtime
    source: https://registry.npmjs.org/%40grpc%2Fgrpc-js/1.14.7
    basis: declared
---

TLS inherits its groups and authentication from the configured Node.js TLS transport.
