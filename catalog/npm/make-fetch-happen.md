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
---

The make-fetch-happen library uses Minipass fetch for remote requests.
