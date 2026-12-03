---
schema_version: 1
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
---

TLS inherits its groups and authentication from the configured Node.js TLS transport.
