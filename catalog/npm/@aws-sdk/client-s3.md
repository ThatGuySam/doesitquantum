---
schema_version: 3
description: AWS SDK for JavaScript S3 Client for Node.js, Browser and React Native.
description_source: https://registry.npmjs.org/@aws-sdk%2Fclient-s3/latest
latest_known_version: 3.1188.0
latest_known_version_source: https://registry.npmjs.org/%40aws-sdk%2Fclient-s3/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/@aws-sdk/client-s3
id: "@aws-sdk/client-s3"
name: "@aws-sdk/client-s3"
kind: "package"
ecosystem: "npm"
vendor: "aws"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The client uses Fetch in browsers and HTTPS in Node.js. Its transport-level key exchange and certificate authentication depend on the selected runtime and peer."
  sources:
    - url: "https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/migrate-client-constructors.html"
      title: "AWS SDK v3 client constructors"
      published: null
      accessed: "2026-12-03"
      quote: "If the client is running in browsers, a different set of options is available."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The client uses Fetch in browsers and HTTPS in Node.js. Its transport-level key exchange and certificate authentication depend on the selected runtime and peer."
  sources:
    - url: "https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/migrate-client-constructors.html"
      title: "AWS SDK v3 client constructors"
      published: null
      accessed: "2026-12-03"
      quote: "If the client is running in browsers, a different set of options is available."
    - url: "https://registry.npmjs.org/@aws-sdk%2Fclient-s3/3.1187.0"
      title: "npm publisher record for @aws-sdk/client-s3 3.1187.0"
      published: null
      accessed: "2026-12-09"
      quote: "\"version\":\"3.1187.0\""
summary: "Check the Node.js or browser transport and the selected AWS request signer."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/migrate-client-constructors.html
    title: AWS SDK v3 client constructors
    published: null
    accessed: '2026-12-03'
    quote: If the client is running in browsers, a different set of options is available.
    id: key-exchange-1
  - url: https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/migrate-client-constructors.html
    title: AWS SDK v3 client constructors
    published: null
    accessed: '2026-12-03'
    quote: If the client is running in browsers, a different set of options is available.
    id: signatures-1
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: Check the Node.js or browser transport and the selected AWS request signer.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: The client uses Fetch in browsers and HTTPS in Node.js. Its transport-level key exchange and certificate authentication depend on the selected runtime and peer.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: npm/@aws-sdk/checksums
    constraint: ^3.1002.9
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fclient-s3/3.1188.0
    basis: declared
  - target: npm/@aws-sdk/core
    constraint: ^3.981.4
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fclient-s3/3.1188.0
    basis: declared
  - target: npm/@aws-sdk/credential-provider-node
    constraint: ^3.972.102
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fclient-s3/3.1188.0
    basis: declared
  - target: npm/@aws-sdk/middleware-sdk-s3
    constraint: ^3.972.94
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fclient-s3/3.1188.0
    basis: declared
  - target: npm/@aws-sdk/signature-v4-multi-region
    constraint: ^3.996.53
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fclient-s3/3.1188.0
    basis: declared
  - target: npm/@aws-sdk/types
    constraint: ^3.975.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fclient-s3/3.1188.0
    basis: declared
  - target: npm/@smithy/core
    constraint: ^3.42.0
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fclient-s3/3.1188.0
    basis: declared
  - target: npm/@smithy/fetch-http-handler
    constraint: ^5.8.1
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fclient-s3/3.1188.0
    basis: declared
  - target: npm/@smithy/node-http-handler
    constraint: ^4.14.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fclient-s3/3.1188.0
    basis: declared
  - target: npm/@smithy/types
    constraint: ^4.21.0
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fclient-s3/3.1188.0
    basis: declared
  - target: npm/tslib
    constraint: ^2.6.2
    usage: runtime
    source: https://registry.npmjs.org/%40aws-sdk%2Fclient-s3/3.1188.0
    basis: declared
---

Check the Node.js or browser transport and the selected AWS request signer.
