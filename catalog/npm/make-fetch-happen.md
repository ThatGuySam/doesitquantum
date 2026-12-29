---
schema_version: 3
description: The make-fetch-happen library uses Minipass fetch for remote requests.
description_source: https://raw.githubusercontent.com/npm/make-fetch-happen/v16.0.2/lib/remote.js
latest_known_version: "16.0.2"
latest_known_version_source: https://registry.npmjs.org/make-fetch-happen/latest
latest_known_version_checked: 2026-12-11
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The make-fetch-happen library uses Minipass fetch for remote requests.
  phase: runtime
aliases: []
registry: npm/make-fetch-happen
id: make-fetch-happen
name: npm make-fetch-happen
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
    - url: https://raw.githubusercontent.com/npm/make-fetch-happen/v16.0.2/lib/remote.js
      title: make-fetch-happen 16.0.2 remote requests
      published: null
      accessed: 2026-12-28
      quote: "const fetch = require('minipass-fetch')"
    - url: https://registry.npmjs.org/make-fetch-happen/16.0.2
      title: "make-fetch-happen 16.0.2 registry record"
      published: null
      accessed: "2026-12-11"
      quote: "\"version\":\"16.0.2\""
signatures:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/npm/make-fetch-happen/v16.0.2/lib/remote.js
      title: make-fetch-happen 16.0.2 remote requests
      published: null
      accessed: 2026-12-28
      quote: "const fetch = require('minipass-fetch')"
summary: The make-fetch-happen library uses Minipass fetch for remote requests.
last_verified: 2026-12-28
confidence: primary
dependencies:
  - target: npm/@gar/promise-retry
    constraint: ^1.0.0
    usage: runtime
    source: https://registry.npmjs.org/make-fetch-happen/16.0.2
    basis: declared
  - target: npm/@npmcli/agent
    constraint: ^5.0.0
    usage: runtime
    source: https://registry.npmjs.org/make-fetch-happen/16.0.2
    basis: declared
  - target: npm/@npmcli/redact
    constraint: ^5.0.0
    usage: runtime
    source: https://registry.npmjs.org/make-fetch-happen/16.0.2
    basis: declared
  - target: npm/cacache
    constraint: ^21.0.2
    usage: runtime
    source: https://registry.npmjs.org/make-fetch-happen/16.0.2
    basis: declared
  - target: npm/http-cache-semantics
    constraint: ^4.1.1
    usage: runtime
    source: https://registry.npmjs.org/make-fetch-happen/16.0.2
    basis: declared
  - target: npm/minipass
    constraint: ^7.0.2
    usage: runtime
    source: https://registry.npmjs.org/make-fetch-happen/16.0.2
    basis: declared
  - target: npm/minipass-fetch
    basis: declared
    phase: runtime
    usage: possible
    constraint: Minipass fetch selected by the installed package
    source: https://raw.githubusercontent.com/npm/make-fetch-happen/v16.0.2/lib/remote.js
  - target: npm/minipass-fetch
    constraint: ^6.0.0
    usage: runtime
    source: https://registry.npmjs.org/make-fetch-happen/16.0.2
    basis: declared
  - target: npm/minipass-flush
    constraint: ^1.0.5
    usage: runtime
    source: https://registry.npmjs.org/make-fetch-happen/16.0.2
    basis: declared
  - target: npm/minipass-pipeline
    constraint: ^1.2.4
    usage: runtime
    source: https://registry.npmjs.org/make-fetch-happen/16.0.2
    basis: declared
  - target: npm/negotiator
    constraint: ^1.0.0
    usage: runtime
    source: https://registry.npmjs.org/make-fetch-happen/16.0.2
    basis: declared
  - target: npm/proc-log
    constraint: ^7.0.0
    usage: runtime
    source: https://registry.npmjs.org/make-fetch-happen/16.0.2
    basis: declared
  - target: npm/ssri
    constraint: ^14.0.0
    usage: runtime
    source: https://registry.npmjs.org/make-fetch-happen/16.0.2
    basis: declared
scope_sources:
  - id: make1
    url: https://raw.githubusercontent.com/npm/make-fetch-happen/v16.0.2/lib/remote.js
    title: make-fetch-happen 16.0.2 remote fetch
    published: null
    accessed: 2026-12-29
    quote: const fetch = require('minipass-fetch')
  - id: make4
    url: https://raw.githubusercontent.com/npm/make-fetch-happen/v16.0.2/lib/remote.js
    title: make-fetch-happen 16.0.2 remote fetch
    published: null
    accessed: 2026-12-29
    quote: let res = await fetch(req, _opts)
  - id: makepkg1
    url: https://raw.githubusercontent.com/npm/make-fetch-happen/v16.0.2/package.json
    title: make-fetch-happen 16.0.2 dependencies
    published: null
    accessed: 2026-12-29
    quote: '"minipass-fetch": "^6.0.0",'
  - id: make2
    url: https://raw.githubusercontent.com/npm/make-fetch-happen/v16.0.2/lib/remote.js
    title: make-fetch-happen 16.0.2 remote fetch
    published: null
    accessed: 2026-12-29
    quote: const { getAgent } = require('@npmcli/agent')
  - id: make3
    url: https://raw.githubusercontent.com/npm/make-fetch-happen/v16.0.2/lib/remote.js
    title: make-fetch-happen 16.0.2 remote fetch
    published: null
    accessed: 2026-12-29
    quote: "const agent = getAgent(request.url, { ...options, signal: undefined })"
  - id: minilib1
    url: https://raw.githubusercontent.com/npm/minipass-fetch/v6.0.1/lib/index.js
    title: Minipass Fetch 6.0.1 request path
    published: null
    accessed: 2026-12-29
    quote: "const send = (options.protocol === 'https:' ? https : http).request"
headline_scope: remote-https
scopes:
  - id: remote-https
    label: Remote HTTPS fetch
    operation: tls
    plane: data
    applies_when: make-fetch-happen 16.0.2 contacts the remote HTTPS origin through its fetch helper.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - make1
      - make4
      - makepkg1
      - make2
      - make3
      - minilib1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs:
          - make1
          - make4
          - makepkg1
          - make2
          - make3
          - minilib1
        note: Minipass Fetch 6.0.1 calls Node.js HTTPS. The range allows other releases and the request agent can change the connection.
      - role: client
        capability: signatures
        status: unknown
        source_refs:
          - make1
          - make4
          - makepkg1
          - make2
          - make3
          - minilib1
        note: Check the installed Minipass Fetch release, agent, TLS settings and peer certificate.
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: client-exchange
        role: client
        capability: key_exchange
        group: tls
        target: npm/minipass-fetch
        version_constraint: ^6.0.0
        applies_when: make-fetch-happen 16.0.2 contacts the remote HTTPS origin through its fetch helper.
        feature: Remote HTTPS fetch
        source_refs:
          - make1
          - make4
          - makepkg1
          - make2
          - make3
          - minilib1
        selection: selected
        evaluation:
          status: unresolved
          note: Minipass Fetch 6.0.1 calls Node.js HTTPS. The range allows other releases and the request agent can change the connection.
      - id: client-authentication
        role: client
        capability: signatures
        group: tls
        target: npm/minipass-fetch
        version_constraint: ^6.0.0
        applies_when: make-fetch-happen 16.0.2 contacts the remote HTTPS origin through its fetch helper.
        feature: Remote HTTPS fetch
        source_refs:
          - make1
          - make4
          - makepkg1
          - make2
          - make3
          - minilib1
        selection: selected
        evaluation:
          status: unresolved
          note: Check the installed Minipass Fetch release, agent, TLS settings and peer certificate.
---

The make-fetch-happen library uses Minipass fetch for remote requests.
