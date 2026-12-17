---
schema_version: 3
description: The official MongoDB driver for Node.js.
description_source: https://registry.npmjs.org/mongodb/latest
latest_known_version: 7.10.1
latest_known_version_source: https://registry.npmjs.org/mongodb/latest
latest_known_version_checked: 2026-12-17
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/mongodb
id: "mongodb"
name: "mongodb"
kind: "package"
ecosystem: "npm"
vendor: "mongodb"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: pq-opt-in
  since_version: null
  algorithm: X25519MLKEM768
  note: Use a TLS-enabled connection, such as mongodb+srv or tls=true, an official Node.js 22.20 build or equivalent with OpenSSL 3.5+, and a TLS 1.3 endpoint that accepts X25519MLKEM768. This covers driver transport. Client-side field encryption is a separate path.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/mongodb/node-mongodb-native/v7.10.0/src/cmap/connect.ts
      title: raw.githubusercontent.com · cmap/connect.ts
      published: null
      accessed: 2026-12-11
      quote: const tlsSocket = tls.connect(parseSslOptions(options));
    - id: search-20261210-key-exchange-2
      url: https://www.mongodb.com/docs/drivers/node/current/security/tls/
      title: www.mongodb.com · security/tls
      published: null
      accessed: 2026-12-11
      quote: you enable TLS on your connection by default
    - id: search-20261210-key-exchange-3
      url: https://nodejs.org/en/blog/release/v22.20.0
      title: nodejs.org · release/v22.20.0
      published: null
      accessed: 2026-12-11
      quote: Node.js now bundles OpenSSL 3.5.2.
    - id: search-20261210-key-exchange-4
      url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md
      title: raw.githubusercontent.com · openssl-3.5.0/NEWS.md
      published: null
      accessed: 2026-12-11
      quote: The default TLS keyshares have been changed to offer X25519MLKEM768
  requires:
    - setting
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The driver passes certificate options to Node TLS. The required peer certificate chain and TLS signature policy were not established for MongoDB deployments, including Atlas. A Node/OpenSSL key-exchange update alone does not establish certificate authentication.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/mongodb/node-mongodb-native/v7.10.0/src/cmap/connect.ts
      title: raw.githubusercontent.com · cmap/connect.ts
      published: null
      accessed: 2026-12-11
      quote: const tlsSocket = tls.connect(parseSslOptions(options));
    - id: search-20261210-signatures-2
      url: https://www.mongodb.com/docs/drivers/node/current/security/tls/
      title: www.mongodb.com · security/tls
      published: null
      accessed: 2026-12-11
      quote: provide your certificates for validation
summary: The MongoDB Node driver can negotiate hybrid key exchange with TLS enabled, a compatible server and a Node build using OpenSSL 3.5+.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://registry.npmjs.org/mongodb/latest
    title: npm publisher metadata for mongodb
    published: null
    accessed: 2026-12-03
    quote: The official MongoDB driver for Node.js
    id: key-exchange-1
  - url: https://registry.npmjs.org/mongodb/latest
    title: npm publisher metadata for mongodb
    published: null
    accessed: 2026-12-03
    quote: The official MongoDB driver for Node.js
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/mongodb/node-mongodb-native/v7.10.0/src/cmap/connect.ts
    title: MongoDB driver TLS transport
    published: null
    accessed: 2026-12-10
    quote: tls.connect
scopes:
  - id: tls
    label: Database client TLS
    operation: tls
    plane: data
    applies_when: The MongoDB Node driver can negotiate hybrid key exchange with TLS enabled, a compatible server and a Node build using OpenSSL 3.5+.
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
        note: Use a TLS-enabled connection, such as mongodb+srv or tls=true, an official Node.js 22.20 build or equivalent with OpenSSL 3.5+, and a TLS 1.3 endpoint that accepts X25519MLKEM768. This covers driver transport. Client-side field encryption is a separate path.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
          - search-20261210-key-exchange-4
      - role: client
        capability: signatures
        status: unknown
        note: The driver passes certificate options to Node TLS. The required peer certificate chain and TLS signature policy were not established for MongoDB deployments, including Atlas. A Node/OpenSSL key-exchange update alone does not establish certificate authentication.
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
    label: MongoDB driver TLS transport
    operation: tls
    plane: data
    applies_when: MongoDB socket with TLS enabled.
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
        version_constraint: Node.js tls.connect
        applies_when: MongoDB socket with TLS enabled.
        feature: MongoDB driver TLS transport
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
        version_constraint: Node.js tls.connect
        applies_when: MongoDB socket with TLS enabled.
        feature: MongoDB driver TLS transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: npm/@aws-sdk/credential-providers
    constraint: ^3.806.0
    usage: possible
    source: https://registry.npmjs.org/mongodb/7.10.1
    basis: declared
  - target: npm/@mongodb-js/saslprep
    constraint: ^1.5.0
    usage: runtime
    source: https://registry.npmjs.org/mongodb/7.10.1
    basis: declared
  - target: npm/@mongodb-js/zstd
    constraint: ^7.0.0
    usage: possible
    source: https://registry.npmjs.org/mongodb/7.10.1
    basis: declared
  - target: npm/bson
    constraint: ^7.3.4
    usage: runtime
    source: https://registry.npmjs.org/mongodb/7.10.1
    basis: declared
  - target: npm/gcp-metadata
    constraint: ^7.0.1
    usage: possible
    source: https://registry.npmjs.org/mongodb/7.10.1
    basis: declared
  - target: npm/kerberos
    constraint: ^7.0.0
    usage: possible
    source: https://registry.npmjs.org/mongodb/7.10.1
    basis: declared
  - target: npm/mongodb-client-encryption
    constraint: ^7.2.0
    usage: possible
    source: https://registry.npmjs.org/mongodb/7.10.1
    basis: declared
  - target: npm/mongodb-connection-string-url
    constraint: ^7.0.2
    usage: runtime
    source: https://registry.npmjs.org/mongodb/7.10.1
    basis: declared
  - target: npm/snappy
    constraint: ^7.3.2
    usage: possible
    source: https://registry.npmjs.org/mongodb/7.10.1
    basis: declared
  - target: npm/socks
    constraint: ^2.8.6
    usage: possible
    source: https://registry.npmjs.org/mongodb/7.10.1
    basis: declared
---

The MongoDB Node driver can negotiate hybrid key exchange with TLS enabled, a compatible server and a Node build using OpenSSL 3.5+.
