---
schema_version: 3
description: The official MongoDB driver for Node.js.
description_source: https://registry.npmjs.org/mongodb/latest
latest_known_version: 7.10.0
latest_known_version_source: https://registry.npmjs.org/mongodb/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls or a separately configured client-side encryption backend."
  sources:
    - url: "https://registry.npmjs.org/mongodb/latest"
      title: "npm publisher metadata for mongodb"
      published: null
      accessed: "2026-12-03"
      quote: "The official MongoDB driver for Node.js"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js tls."
  sources:
    - url: "https://registry.npmjs.org/mongodb/latest"
      title: "npm publisher metadata for mongodb"
      published: null
      accessed: "2026-12-03"
      quote: "The official MongoDB driver for Node.js"
summary: "Check Node.js tls or a separately configured client-side encryption backend for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://registry.npmjs.org/mongodb/latest
    title: npm publisher metadata for mongodb
    published: null
    accessed: '2026-12-03'
    quote: The official MongoDB driver for Node.js
    id: key-exchange-1
  - url: https://registry.npmjs.org/mongodb/latest
    title: npm publisher metadata for mongodb
    published: null
    accessed: '2026-12-03'
    quote: The official MongoDB driver for Node.js
    id: signatures-1
scopes:
  - id: tls
    label: Database client TLS
    operation: tls
    plane: data
    applies_when: Check Node.js tls or a separately configured client-side encryption backend for the effective algorithms.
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
        note: Inherits from Node.js tls or a separately configured client-side encryption backend.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: npm/@aws-sdk/credential-providers
    constraint: ^3.806.0
    usage: possible
    source: https://registry.npmjs.org/mongodb/7.10.0
    basis: declared
  - target: npm/@mongodb-js/saslprep
    constraint: ^1.5.0
    usage: runtime
    source: https://registry.npmjs.org/mongodb/7.10.0
    basis: declared
  - target: npm/@mongodb-js/zstd
    constraint: ^7.0.0
    usage: possible
    source: https://registry.npmjs.org/mongodb/7.10.0
    basis: declared
  - target: npm/bson
    constraint: ^7.3.4
    usage: runtime
    source: https://registry.npmjs.org/mongodb/7.10.0
    basis: declared
  - target: npm/gcp-metadata
    constraint: ^7.0.1
    usage: possible
    source: https://registry.npmjs.org/mongodb/7.10.0
    basis: declared
  - target: npm/kerberos
    constraint: ^7.0.0
    usage: possible
    source: https://registry.npmjs.org/mongodb/7.10.0
    basis: declared
  - target: npm/mongodb-client-encryption
    constraint: ^7.2.0
    usage: possible
    source: https://registry.npmjs.org/mongodb/7.10.0
    basis: declared
  - target: npm/mongodb-connection-string-url
    constraint: ^7.0.2
    usage: runtime
    source: https://registry.npmjs.org/mongodb/7.10.0
    basis: declared
  - target: npm/snappy
    constraint: ^7.3.2
    usage: possible
    source: https://registry.npmjs.org/mongodb/7.10.0
    basis: declared
  - target: npm/socks
    constraint: ^2.8.6
    usage: possible
    source: https://registry.npmjs.org/mongodb/7.10.0
    basis: declared
---

Check Node.js tls or a separately configured client-side encryption backend for the effective algorithms.
