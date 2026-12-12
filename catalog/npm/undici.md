---
schema_version: 3
description: An HTTP/1.1 client, written from scratch for Node.js.
description_source: https://registry.npmjs.org/undici/latest
latest_known_version: 8.14.1
latest_known_version_source: https://registry.npmjs.org/undici/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/undici
id: "undici"
name: "undici"
kind: "package"
ecosystem: "npm"
vendor: "nodejs"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: pq-opt-in
  since_version: null
  algorithm: X25519MLKEM768
  note: Use a Node.js runtime with OpenSSL 3.5+, such as the official Node 22.20 build, and a compatible TLS 1.3 peer. Undici v8.14.1 allows Node 22.19, so package installation alone does not ensure the hybrid offer. The stock connector inherits the runtime's default groups.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/nodejs/undici/v8.14.1/lib/core/connect.js
      title: raw.githubusercontent.com · core/connect.js
      published: null
      accessed: 2026-12-11
      quote: socket = tls.connect({
    - id: search-20261210-key-exchange-2
      url: https://raw.githubusercontent.com/nodejs/undici/v8.14.1/package.json
      title: raw.githubusercontent.com · v8.14.1/package.json
      published: null
      accessed: 2026-12-11
      quote: '"node": ">=22.19.0"'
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
    - client-upgrade-config
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The stock HTTPS connector calls Node TLS and supports alternate connectors. A package-wide signature status needs the deployed Node/OpenSSL build, the certificate hierarchy and the handshake signature policy.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/nodejs/undici/v8.14.1/lib/core/connect.js
      title: raw.githubusercontent.com · core/connect.js
      published: null
      accessed: 2026-12-11
      quote: socket = tls.connect({
    - id: search-20261210-signatures-2
      url: https://raw.githubusercontent.com/nodejs/undici/v8.14.1/package.json
      title: raw.githubusercontent.com · v8.14.1/package.json
      published: null
      accessed: 2026-12-11
      quote: '"node": ">=22.19.0"'
summary: Undici’s default HTTPS connector can negotiate hybrid TLS on Node builds using OpenSSL 3.5+ with compatible peers. Custom connectors can change the result.
last_verified: "2026-12-08"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/nodejs/undici/v8.14.1/lib/core/connect.js
    title: raw.githubusercontent.com · connect.js
    published: null
    accessed: 2026-12-08
    quote: socket = tls.connect(
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/nodejs/undici/v8.14.1/lib/core/connect.js
    title: raw.githubusercontent.com · connect.js
    published: null
    accessed: 2026-12-08
    quote: socket = tls.connect(
    id: signatures-1
  - id: node-tls
    url: https://nodejs.org/download/release/latest-v22.x/docs/api/tls.html
    title: Node.js TLS module
    quote: is built on top of OpenSSL
    published: null
    accessed: 2026-12-03
  - id: undici-connector
    url: https://undici.nodejs.org/api/Connector
    title: Undici connector
    quote: "It opens a net.Socket for http: targets or a tls.TLSSocket for https: targets"
    published: null
    accessed: 2026-12-08
  - id: trace-provider-5
    url: https://raw.githubusercontent.com/nodejs/undici/v8.14.1/lib/core/connect.js
    title: Undici Node.js HTTPS transport
    published: null
    accessed: 2026-12-10
    quote: tls.connect
scopes:
  - id: tls
    label: Undici outbound HTTPS
    operation: tls
    plane: data
    applies_when: Undici’s default HTTPS connector can negotiate hybrid TLS on Node builds using OpenSSL 3.5+ with compatible peers. Custom connectors can change the result.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - node-tls
      - undici-connector
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Use a Node.js runtime with OpenSSL 3.5+, such as the official Node 22.20 build, and a compatible TLS 1.3 peer. Undici v8.14.1 allows Node 22.19, so package installation alone does not ensure the hybrid offer. The stock connector inherits the runtime's default groups.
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
        note: The stock HTTPS connector calls Node TLS and supports alternate connectors. A package-wide signature status needs the deployed Node/OpenSSL build, the certificate hierarchy and the handshake signature policy.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: nodejs
        target: runtime/nodejs
        version_constraint: Node.js runtime used by the installed Undici
        applies_when: Check Node.js tls for the effective algorithms.
        feature: Node TLS connector for HTTPS
        source_refs:
          - undici-connector
          - node-tls
        selection: selected
        evaluation:
          status: unresolved
          note: The stock connector selects Node TLS. Custom connectors and different Node builds change the provider.
  - id: trace-2
    label: Undici Node.js HTTPS transport
    operation: tls
    plane: data
    applies_when: HTTPS on the default Undici connector.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-5
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Use a Node.js runtime with OpenSSL 3.5+, such as the official Node 22.20 build, and a compatible TLS 1.3 peer. Undici v8.14.1 allows Node 22.19, so package installation alone does not ensure the hybrid offer. The stock connector inherits the runtime's default groups.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
          - search-20261210-key-exchange-4
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: runtime/nodejs
        version_constraint: Provider used by the cited transport path
        applies_when: HTTPS on the default Undici connector.
        feature: Undici Node.js HTTPS transport
        source_refs:
          - trace-provider-5
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: runtime/nodejs
        version_constraint: Provider used by the cited transport path
        applies_when: HTTPS on the default Undici connector.
        feature: Undici Node.js HTTPS transport
        source_refs:
          - trace-provider-5
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies: []
---

Undici’s default HTTPS connector can negotiate hybrid TLS on Node builds using OpenSSL 3.5+ with compatible peers. Custom connectors can change the result.
