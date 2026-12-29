---
schema_version: 3
description: npm-registry-fetch sends requests to npm registries using make-fetch-happen.
description_source: https://raw.githubusercontent.com/npm/npm-registry-fetch/v20.0.2/lib/index.js
latest_known_version: 20.0.2
latest_known_version_source: https://registry.npmjs.org/npm-registry-fetch/20.0.2
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: npm-registry-fetch sends requests to npm registries using make-fetch-happen.
  phase: runtime
aliases: []
registry: npm/npm-registry-fetch
id: npm-registry-fetch
name: npm-registry-fetch
kind: package
ecosystem: npm
vendor: npm
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  algorithm: null
  note: The installed transport, its settings and the peer determine the effective algorithm.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/npm/npm-registry-fetch/v20.0.2/lib/index.js
      title: npm-registry-fetch v20.0.2 HTTP client
      published: null
      accessed: 2026-12-10
      quote: require('make-fetch-happen')
signatures:
  status: unknown
  algorithm: null
  note: The installed transport, its settings and the peer determine the effective algorithm.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/npm/npm-registry-fetch/v20.0.2/lib/index.js
      title: npm-registry-fetch v20.0.2 HTTP client
      published: null
      accessed: 2026-12-10
      quote: require('make-fetch-happen')
summary: npm-registry-fetch sends requests to npm registries using make-fetch-happen.
last_verified: 2026-12-10
confidence: primary
dependencies:
  - target: npm/@npmcli/redact
    constraint: ^5.0.0
    usage: runtime
    source: https://registry.npmjs.org/npm-registry-fetch/20.0.2
    basis: declared
  - target: npm/jsonparse
    constraint: ^1.3.1
    usage: runtime
    source: https://registry.npmjs.org/npm-registry-fetch/20.0.2
    basis: declared
  - target: npm/make-fetch-happen
    constraint: ^16.0.2
    usage: runtime
    source: https://registry.npmjs.org/npm-registry-fetch/20.0.2
    basis: declared
    phase: runtime
    scope: The registry client calls make-fetch-happen with its agent and cache settings.
  - target: npm/minipass
    constraint: ^7.0.2
    usage: runtime
    source: https://registry.npmjs.org/npm-registry-fetch/20.0.2
    basis: declared
  - target: npm/minipass-fetch
    constraint: ^6.0.0
    usage: runtime
    source: https://registry.npmjs.org/npm-registry-fetch/20.0.2
    basis: declared
    phase: runtime
    relationship: context
    scope: The registry client imports Response to wrap a reply when ignoreBody is set. Separately, make-fetch-happen 16.0.2 uses Minipass Fetch for remote requests.
  - target: npm/minizlib
    constraint: ^3.0.1
    usage: runtime
    source: https://registry.npmjs.org/npm-registry-fetch/20.0.2
    basis: declared
  - target: npm/npm-package-arg
    constraint: ^14.0.0
    usage: runtime
    source: https://registry.npmjs.org/npm-registry-fetch/20.0.2
    basis: declared
  - target: npm/proc-log
    constraint: ^7.0.0
    usage: runtime
    source: https://registry.npmjs.org/npm-registry-fetch/20.0.2
    basis: declared
scope_sources:
  - id: npma1
    url: https://raw.githubusercontent.com/npm/npm-registry-fetch/v20.0.2/lib/index.js
    title: npm-registry-fetch 20.0.2 registry request
    published: null
    accessed: 2026-12-29
    quote: const fetch = require('make-fetch-happen')
  - id: npma2
    url: https://raw.githubusercontent.com/npm/npm-registry-fetch/v20.0.2/lib/index.js
    title: npm-registry-fetch 20.0.2 registry request
    published: null
    accessed: 2026-12-29
    quote: |-
      const p = fetch(uri, {
            agent: opts.agent,
  - id: manifest1
    url: https://raw.githubusercontent.com/npm/npm-registry-fetch/v20.0.2/package.json
    title: npm-registry-fetch 20.0.2 dependencies
    published: null
    accessed: 2026-12-29
    quote: '"make-fetch-happen": "^16.0.2",'
  - id: default1
    url: https://raw.githubusercontent.com/npm/npm-registry-fetch/v20.0.2/lib/default-opts.js
    title: npm-registry-fetch 20.0.2 defaults
    published: null
    accessed: 2026-12-29
    quote: "registry: 'https://registry.npmjs.org/',"
  - id: npma3
    url: https://raw.githubusercontent.com/npm/npm-registry-fetch/v20.0.2/lib/index.js
    title: npm-registry-fetch 20.0.2 registry request
    published: null
    accessed: 2026-12-29
    quote: "cache: getCacheMode(opts),"
  - id: npma4
    url: https://raw.githubusercontent.com/npm/npm-registry-fetch/v20.0.2/lib/index.js
    title: npm-registry-fetch 20.0.2 registry request
    published: null
    accessed: 2026-12-29
    quote: "proxy: opts.httpsProxy || opts.proxy,"
  - id: npma5
    url: https://raw.githubusercontent.com/npm/npm-registry-fetch/v20.0.2/lib/index.js
    title: npm-registry-fetch 20.0.2 registry request
    published: null
    accessed: 2026-12-29
    quote: "strictSSL: opts.strictSSL,"
  - id: npma6
    url: https://raw.githubusercontent.com/npm/npm-registry-fetch/v20.0.2/lib/index.js
    title: npm-registry-fetch 20.0.2 registry request
    published: null
    accessed: 2026-12-29
    quote: return opts.offline ? 'only-if-cached'
  - id: manifest2
    url: https://raw.githubusercontent.com/npm/npm-registry-fetch/v20.0.2/package.json
    title: npm-registry-fetch 20.0.2 dependencies
    published: null
    accessed: 2026-12-29
    quote: '"minipass-fetch": "^6.0.0",'
  - id: check1
    url: https://raw.githubusercontent.com/npm/npm-registry-fetch/v20.0.2/lib/check-response.js
    title: npm-registry-fetch 20.0.2 response handling
    published: null
    accessed: 2026-12-29
    quote: const { Response } = require('minipass-fetch')
  - id: check2
    url: https://raw.githubusercontent.com/npm/npm-registry-fetch/v20.0.2/lib/check-response.js
    title: npm-registry-fetch 20.0.2 response handling
    published: null
    accessed: 2026-12-29
    quote: |-
      if (opts.ignoreBody) {
              res.body.resume()
              return new Response(null, res)
  - id: make1
    url: https://raw.githubusercontent.com/npm/make-fetch-happen/v16.0.2/lib/remote.js
    title: make-fetch-happen 16.0.2 remote request
    published: null
    accessed: 2026-12-29
    quote: const fetch = require('minipass-fetch')
  - id: make2
    url: https://raw.githubusercontent.com/npm/make-fetch-happen/v16.0.2/lib/remote.js
    title: make-fetch-happen 16.0.2 remote request
    published: null
    accessed: 2026-12-29
    quote: let res = await fetch(req, _opts)
headline_scope: registry-https
scopes:
  - id: registry-https
    label: Registry HTTPS requests
    operation: tls
    plane: data
    applies_when: npm-registry-fetch 20.0.2 makes a remote HTTPS request to the configured registry.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - npma1
      - npma2
      - manifest1
      - default1
      - npma3
      - npma4
      - npma5
      - npma6
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        source_refs:
          - npma1
          - npma2
          - manifest1
          - default1
          - npma3
          - npma4
          - npma5
          - npma6
        note: The installed make-fetch-happen release, agent, proxy and registry determine the transport and TLS group.
      - role: client
        capability: signatures
        status: unknown
        source_refs:
          - npma1
          - npma2
          - manifest1
          - default1
          - npma3
          - npma4
          - npma5
          - npma6
        note: Server authentication depends on the configured TLS options, proxy and registry certificate.
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: client-exchange
        role: client
        capability: key_exchange
        group: tls
        target: npm/make-fetch-happen
        version_constraint: ^16.0.2
        applies_when: npm-registry-fetch 20.0.2 makes a remote HTTPS request to the configured registry.
        feature: Registry HTTPS requests
        source_refs:
          - npma1
          - npma2
          - manifest1
          - default1
          - npma3
          - npma4
          - npma5
          - npma6
        selection: selected
        evaluation:
          status: unresolved
          note: The installed make-fetch-happen release, agent, proxy and registry determine the transport and TLS group.
      - id: client-authentication
        role: client
        capability: signatures
        group: tls
        target: npm/make-fetch-happen
        version_constraint: ^16.0.2
        applies_when: npm-registry-fetch 20.0.2 makes a remote HTTPS request to the configured registry.
        feature: Registry HTTPS requests
        source_refs:
          - npma1
          - npma2
          - manifest1
          - default1
          - npma3
          - npma4
          - npma5
          - npma6
        selection: selected
        evaluation:
          status: unresolved
          note: Server authentication depends on the configured TLS options, proxy and registry certificate.
---

npm-registry-fetch sends requests to npm registries using make-fetch-happen.

[Upstream documentation](https://raw.githubusercontent.com/npm/npm-registry-fetch/v20.0.2/lib/index.js)
