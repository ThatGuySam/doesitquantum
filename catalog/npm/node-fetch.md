---
schema_version: 3
description: A light-weight module that brings Fetch API to node.js.
description_source: https://registry.npmjs.org/node-fetch/latest
latest_known_version: 3.3.2
latest_known_version_source: https://registry.npmjs.org/node-fetch/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "node-fetch v3.3.2 uses Node.js HTTPS for secure requests. Its negotiated groups and authentication depend on the Node.js runtime and peer."
  sources:
    - url: "https://raw.githubusercontent.com/node-fetch/node-fetch/v3.3.2/src/index.js"
      title: "node-fetch v3.3.2 request source"
      published: null
      accessed: "2026-12-03"
      quote: "import https from 'node:https';"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "node-fetch v3.3.2 uses Node.js HTTPS for secure requests. Its negotiated groups and authentication depend on the Node.js runtime and peer."
  sources:
    - url: "https://raw.githubusercontent.com/node-fetch/node-fetch/v3.3.2/src/index.js"
      title: "node-fetch v3.3.2 request source"
      published: null
      accessed: "2026-12-03"
      quote: "import https from 'node:https';"
summary: "Check Node.js HTTPS agent for the effective algorithms."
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
    applies_when: Check Node.js HTTPS agent for the effective algorithms.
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
        note: node-fetch v3.3.2 uses Node.js HTTPS for secure requests. Its negotiated groups and authentication depend on the Node.js runtime and peer.
        source_refs:
          - key-exchange-1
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

Check Node.js HTTPS agent for the effective algorithms.
