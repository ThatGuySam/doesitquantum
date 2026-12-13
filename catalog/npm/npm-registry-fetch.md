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
---

npm-registry-fetch sends requests to npm registries using make-fetch-happen.

[Upstream documentation](https://raw.githubusercontent.com/npm/npm-registry-fetch/v20.0.2/lib/index.js)
