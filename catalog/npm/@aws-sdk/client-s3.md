---
schema_version: 3
description: AWS SDK for JavaScript S3 Client for Node.js, Browser and React Native.
description_source: https://registry.npmjs.org/@aws-sdk%2Fclient-s3/latest
latest_known_version: 3.1188.0
latest_known_version_source: https://registry.npmjs.org/%40aws-sdk%2Fclient-s3/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-11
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
  status: pq-opt-in
  since_version: null
  algorithm: X25519MLKEM768
  note: Run the Node SDK on a supported PQ TLS runtime, such as official Node 22.20 LTS or 24.9, and target a supported S3 endpoint. The stock handler enables hybrid negotiation on that runtime. Older runtimes and S3 Multi-Region Access Points change the result.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1188.0/clients/client-s3/src/runtimeConfig.ts
      title: raw.githubusercontent.com · src/runtimeConfig.ts
      published: null
      accessed: 2026-12-11
      quote: NodeHttpHandler as RequestHandler
    - id: search-20261210-key-exchange-2
      url: https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html
      title: docs.aws.amazon.com · guide/pqtls-details.html
      published: null
      accessed: 2026-12-11
      quote: PQ TLS is enabled and preferred by default for those and subsequent versions.
    - id: search-20261210-key-exchange-3
      url: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryptionInTransit.PQ-TLS.html
      title: docs.aws.amazon.com · userguide/UsingEncryptionInTransit.PQ-TLS.html
      published: null
      accessed: 2026-12-11
      quote: except for Multi-Region Access Points.
  requires:
    - client-upgrade-config
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The S3 client delegates TLS certificate authentication to its HTTP handler and runtime. The AWS readiness documentation confirms hybrid key exchange. S3 endpoint TLS signature algorithms and certificate chains still need a first-party source.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/v3.1188.0/clients/client-s3/src/runtimeConfig.ts
      title: raw.githubusercontent.com · src/runtimeConfig.ts
      published: null
      accessed: 2026-12-11
      quote: NodeHttpHandler as RequestHandler
    - id: search-20261210-signatures-2
      url: https://docs.aws.amazon.com/AmazonS3/latest/userguide/UsingEncryptionInTransit.PQ-TLS.html
      title: docs.aws.amazon.com · userguide/UsingEncryptionInTransit.PQ-TLS.html
      published: null
      accessed: 2026-12-11
      quote: Amazon S3 supports hybrid PQ-TLS
summary: The JavaScript S3 client can negotiate hybrid TLS on supported Node builds and S3 endpoints. Multi-Region Access Points are excluded.
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/migrate-client-constructors.html
    title: AWS SDK v3 client constructors
    published: null
    accessed: 2026-12-03
    quote: If the client is running in browsers, a different set of options is available.
    id: key-exchange-1
  - url: https://docs.aws.amazon.com/sdk-for-javascript/v3/developer-guide/migrate-client-constructors.html
    title: AWS SDK v3 client constructors
    published: null
    accessed: 2026-12-03
    quote: If the client is running in browsers, a different set of options is available.
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/aws/aws-sdk-js-v3/main/clients/client-s3/src/runtimeConfig.ts
    title: Amazon S3 Node SDK HTTP transport
    published: null
    accessed: 2026-12-10
    quote: NodeHttpHandler
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: The JavaScript S3 client can negotiate hybrid TLS on supported Node builds and S3 endpoints. Multi-Region Access Points are excluded.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Run the Node SDK on a supported PQ TLS runtime, such as official Node 22.20 LTS or 24.9, and target a supported S3 endpoint. The stock handler enables hybrid negotiation on that runtime. Older runtimes and S3 Multi-Region Access Points change the result.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
      - role: client
        capability: signatures
        status: unknown
        note: The S3 client delegates TLS certificate authentication to its HTTP handler and runtime. The AWS readiness documentation confirms hybrid key exchange. S3 endpoint TLS signature algorithms and certificate chains still need a first-party source.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: Amazon S3 Node SDK HTTP transport
    operation: tls
    plane: data
    applies_when: HTTPS requests with the S3 SDK’s generated default Node transport.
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
        target: npm/@smithy/node-http-handler
        version_constraint: NodeHttpHandler selected by the S3 SDK
        applies_when: HTTPS requests with the S3 SDK’s generated default Node transport.
        feature: Amazon S3 Node SDK HTTP transport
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
        target: npm/@smithy/node-http-handler
        version_constraint: NodeHttpHandler selected by the S3 SDK
        applies_when: HTTPS requests with the S3 SDK’s generated default Node transport.
        feature: Amazon S3 Node SDK HTTP transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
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

The JavaScript S3 client can negotiate hybrid TLS on supported Node builds and S3 endpoints. Multi-Region Access Points are excluded.
