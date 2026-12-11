---
schema_version: 3
description: The make-fetch-happen library uses Minipass fetch for remote requests.
description_source: https://raw.githubusercontent.com/npm/make-fetch-happen/main/lib/remote.js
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
    - url: https://raw.githubusercontent.com/npm/make-fetch-happen/main/lib/remote.js
      title: npm make-fetch-happen upstream source
      published: null
      accessed: 2026-12-10
      quote: const fetch = require('minipass-fetch')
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
    - url: https://raw.githubusercontent.com/npm/make-fetch-happen/main/lib/remote.js
      title: npm make-fetch-happen upstream source
      published: null
      accessed: 2026-12-10
      quote: const fetch = require('minipass-fetch')
summary: The make-fetch-happen library uses Minipass fetch for remote requests.
last_verified: 2026-12-11
confidence: primary
dependencies:
  - target: npm/minipass-fetch
    basis: declared
    phase: runtime
    usage: possible
    constraint: Minipass fetch selected by the installed package
    source: https://raw.githubusercontent.com/npm/make-fetch-happen/main/lib/remote.js
---

The make-fetch-happen library uses Minipass fetch for remote requests.
