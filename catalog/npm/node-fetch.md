---
schema_version: 3
description: A light-weight module that brings Fetch API to node.js.
description_source: https://registry.npmjs.org/node-fetch/latest
latest_known_version: 3.3.2
latest_known_version_source: https://registry.npmjs.org/node-fetch/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/node-fetch
id: "node-fetch"
name: "node-fetch"
kind: "package"
ecosystem: "npm"
vendor: "node-fetch"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: pq-opt-in
  since_version: null
  algorithm: X25519MLKEM768
  note: Run node-fetch v3.3.2 on an official Node.js 22.20 build or equivalent OpenSSL 3.5+ runtime and use HTTPS with a compatible TLS 1.3 peer. The stock HTTPS agent inherits the runtime's group preference. The package also supports Node versions that predate this support.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/node-fetch/node-fetch/v3.3.2/src/index.js
      title: raw.githubusercontent.com · src/index.js
      published: null
      accessed: 2026-12-11
      quote: "const send = (parsedURL.protocol === 'https:' ? https : http).request;"
    - id: search-20261210-key-exchange-2
      url: https://raw.githubusercontent.com/node-fetch/node-fetch/v3.3.2/README.md
      title: raw.githubusercontent.com · v3.3.2/README.md
      published: null
      accessed: 2026-12-11
      quote: If no agent is specified, the default agent provided by Node.js is used.
    - id: search-20261210-key-exchange-3
      url: https://raw.githubusercontent.com/node-fetch/node-fetch/v3.3.2/package.json
      title: raw.githubusercontent.com · v3.3.2/package.json
      published: null
      accessed: 2026-12-11
      quote: '"node": "^12.20.0 || ^14.13.1 || >=16.0.0"'
    - id: search-20261210-key-exchange-4
      url: https://nodejs.org/en/blog/release/v22.20.0
      title: nodejs.org · release/v22.20.0
      published: null
      accessed: 2026-12-11
      quote: Node.js now bundles OpenSSL 3.5.2.
    - id: search-20261210-key-exchange-5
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
  note: node-fetch delegates HTTPS to Node. The selected agent, Node/OpenSSL configuration and the peer certificate hierarchy are needed to establish the package's effective TLS signature algorithm.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/node-fetch/node-fetch/v3.3.2/src/index.js
      title: raw.githubusercontent.com · src/index.js
      published: null
      accessed: 2026-12-11
      quote: "const send = (parsedURL.protocol === 'https:' ? https : http).request;"
summary: node-fetch v3.3.2 can use hybrid HTTPS with a compatible server and Node build using OpenSSL 3.5+. A custom agent can change negotiation.
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://raw.githubusercontent.com/node-fetch/node-fetch/v3.3.2/src/index.js
    title: node-fetch v3.3.2 request source
    published: null
    accessed: 2026-12-03
    quote: import https from 'node:https';
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/node-fetch/node-fetch/v3.3.2/src/index.js
    title: node-fetch v3.3.2 request source
    published: null
    accessed: 2026-12-03
    quote: import https from 'node:https';
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/node-fetch/node-fetch/v3.3.2/src/index.js
    title: node-fetch HTTPS transport
    published: null
    accessed: 2026-12-10
    quote: "(parsedURL.protocol === 'https:' ? https : http).request"
scopes:
  - id: tls
    label: Outbound HTTPS client
    operation: tls
    plane: data
    applies_when: node-fetch v3.3.2 can use hybrid HTTPS with a compatible server and Node build using OpenSSL 3.5+. A custom agent can change negotiation.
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
        note: Run node-fetch v3.3.2 on an official Node.js 22.20 build or equivalent OpenSSL 3.5+ runtime and use HTTPS with a compatible TLS 1.3 peer. The stock HTTPS agent inherits the runtime's group preference. The package also supports Node versions that predate this support.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
          - search-20261210-key-exchange-4
          - search-20261210-key-exchange-5
      - role: client
        capability: signatures
        status: unknown
        note: node-fetch delegates HTTPS to Node. The selected agent, Node/OpenSSL configuration and the peer certificate hierarchy are needed to establish the package's effective TLS signature algorithm.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-20261210-signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: node-fetch HTTPS transport
    operation: tls
    plane: data
    applies_when: HTTPS URLs through the default Node transport.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Run node-fetch v3.3.2 on an official Node.js 22.20 build or equivalent OpenSSL 3.5+ runtime and use HTTPS with a compatible TLS 1.3 peer. The stock HTTPS agent inherits the runtime's group preference. The package also supports Node versions that predate this support.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
          - search-20261210-key-exchange-4
          - search-20261210-key-exchange-5
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: runtime/nodejs
        version_constraint: Node.js HTTPS implementation in node-fetch 3.3.2
        applies_when: HTTPS URLs through the default Node transport.
        feature: node-fetch HTTPS transport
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
        version_constraint: Node.js HTTPS implementation in node-fetch 3.3.2
        applies_when: HTTPS URLs through the default Node transport.
        feature: node-fetch HTTPS transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: npm/data-uri-to-buffer
    constraint: ^4.0.0
    usage: runtime
    source: https://registry.npmjs.org/node-fetch/3.3.2
    basis: declared
  - target: npm/fetch-blob
    constraint: ^3.1.4
    usage: runtime
    source: https://registry.npmjs.org/node-fetch/3.3.2
    basis: declared
  - target: npm/formdata-polyfill
    constraint: ^4.0.10
    usage: runtime
    source: https://registry.npmjs.org/node-fetch/3.3.2
    basis: declared
---

node-fetch v3.3.2 can use hybrid HTTPS with a compatible server and Node build using OpenSSL 3.5+. A custom agent can change negotiation.
