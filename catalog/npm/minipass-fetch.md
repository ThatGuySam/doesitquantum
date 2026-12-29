---
schema_version: 3
description: Minipass fetch uses Node.js HTTP and HTTPS client APIs.
description_source: https://raw.githubusercontent.com/npm/minipass-fetch/v6.0.1/lib/index.js
latest_known_version: "6.0.1"
latest_known_version_source: https://registry.npmjs.org/minipass-fetch/latest
latest_known_version_checked: 2026-12-11
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: Minipass fetch uses Node.js HTTP and HTTPS client APIs.
  phase: runtime
aliases: []
registry: npm/minipass-fetch
id: minipass-fetch
name: Minipass fetch transport
kind: package
ecosystem: npm
vendor: npm
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/npm/minipass-fetch/v6.0.1/lib/index.js
      title: Minipass fetch 6.0.1 HTTP and HTTPS selection
      published: null
      accessed: 2026-12-28
      quote: "const send = (options.protocol === 'https:' ? https : http).request"
    - url: https://registry.npmjs.org/minipass-fetch/6.0.1
      title: "Minipass fetch 6.0.1 registry record"
      published: null
      accessed: "2026-12-11"
      quote: "\"version\":\"6.0.1\""
signatures:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/npm/minipass-fetch/v6.0.1/lib/index.js
      title: Minipass fetch 6.0.1 HTTP and HTTPS selection
      published: null
      accessed: 2026-12-28
      quote: "const send = (options.protocol === 'https:' ? https : http).request"
summary: Minipass fetch uses Node.js HTTP and HTTPS client APIs.
last_verified: 2026-12-28
confidence: primary
dependencies:
  - target: npm/iconv-lite
    constraint: ^0.7.2
    usage: possible
    source: https://registry.npmjs.org/minipass-fetch/6.0.1
    basis: declared
  - target: npm/minipass
    constraint: ^7.0.3
    usage: runtime
    source: https://registry.npmjs.org/minipass-fetch/6.0.1
    basis: declared
  - target: npm/minipass-sized
    constraint: ^2.0.0
    usage: runtime
    source: https://registry.npmjs.org/minipass-fetch/6.0.1
    basis: declared
  - target: npm/minizlib
    constraint: ^3.0.1
    usage: runtime
    source: https://registry.npmjs.org/minipass-fetch/6.0.1
    basis: declared
  - target: runtime/nodejs
    basis: declared
    phase: runtime
    usage: possible
    constraint: Native Node HTTPS requests
    source: https://raw.githubusercontent.com/npm/minipass-fetch/v6.0.1/lib/index.js
scope_sources:
  - id: minilib1
    url: https://raw.githubusercontent.com/npm/minipass-fetch/v6.0.1/lib/index.js
    title: Minipass Fetch 6.0.1 request path
    published: null
    accessed: 2026-12-29
    quote: const https = require('https')
  - id: minilib2
    url: https://raw.githubusercontent.com/npm/minipass-fetch/v6.0.1/lib/index.js
    title: Minipass Fetch 6.0.1 request path
    published: null
    accessed: 2026-12-29
    quote: "const send = (options.protocol === 'https:' ? https : http).request"
  - id: minilib3
    url: https://raw.githubusercontent.com/npm/minipass-fetch/v6.0.1/lib/index.js
    title: Minipass Fetch 6.0.1 request path
    published: null
    accessed: 2026-12-29
    quote: const req = send(options)
  - id: npmpkg1
    url: https://raw.githubusercontent.com/npm/minipass-fetch/v6.0.1/package.json
    title: Minipass Fetch 6.0.1 engine range
    published: null
    accessed: 2026-12-29
    quote: |-
      "engines": {
          "node": "^22.22.2 || ^24.15.0 || >=26.0.0"
headline_scope: node-https
scopes:
  - id: node-https
    label: Minipass Fetch HTTPS client
    operation: tls
    plane: data
    applies_when: Minipass Fetch 6.0.1 sends a remote HTTPS request with Node.js.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - minilib1
      - minilib2
      - minilib3
      - npmpkg1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs:
          - minilib1
          - minilib2
          - minilib3
          - npmpkg1
        note: The engine range does not identify the installed TLS library, agent settings or peer groups.
      - role: client
        capability: signatures
        status: unknown
        source_refs:
          - minilib1
          - minilib2
          - minilib3
          - npmpkg1
        note: Server authentication depends on the HTTPS agent, certificate settings and peer.
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: client-exchange
        role: client
        capability: key_exchange
        group: tls
        target: runtime/nodejs
        version_constraint: ^22.22.2 || ^24.15.0 || >=26.0.0
        applies_when: Minipass Fetch 6.0.1 sends a remote HTTPS request with Node.js.
        feature: Minipass Fetch HTTPS client
        source_refs:
          - minilib1
          - minilib2
          - minilib3
          - npmpkg1
        selection: selected
        evaluation:
          status: unresolved
          note: The engine range does not identify the installed TLS library, agent settings or peer groups.
      - id: client-authentication
        role: client
        capability: signatures
        group: tls
        target: runtime/nodejs
        version_constraint: ^22.22.2 || ^24.15.0 || >=26.0.0
        applies_when: Minipass Fetch 6.0.1 sends a remote HTTPS request with Node.js.
        feature: Minipass Fetch HTTPS client
        source_refs:
          - minilib1
          - minilib2
          - minilib3
          - npmpkg1
        selection: selected
        evaluation:
          status: unresolved
          note: Server authentication depends on the HTTPS agent, certificate settings and peer.
---

Minipass fetch uses Node.js HTTP and HTTPS client APIs.
