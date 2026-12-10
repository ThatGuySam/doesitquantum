---
schema_version: 3
description: Minipass fetch uses Node.js HTTP and HTTPS client APIs.
description_source: https://raw.githubusercontent.com/npm/minipass-fetch/main/lib/index.js
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: Minipass fetch uses Node.js HTTP and HTTPS client APIs.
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
    - url: https://raw.githubusercontent.com/npm/minipass-fetch/main/lib/index.js
      title: Minipass fetch transport upstream source
      published: null
      accessed: 2026-12-10
      quote: const https = require('https')
signatures:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/npm/minipass-fetch/main/lib/index.js
      title: Minipass fetch transport upstream source
      published: null
      accessed: 2026-12-10
      quote: const https = require('https')
summary: Minipass fetch uses Node.js HTTP and HTTPS client APIs.
last_verified: 2026-12-10
confidence: primary
dependencies:
  - target: runtime/nodejs
    basis: declared
    phase: runtime
    usage: possible
    constraint: Native Node HTTPS requests
    source: https://raw.githubusercontent.com/npm/minipass-fetch/main/lib/index.js
---

Minipass fetch uses Node.js HTTP and HTTPS client APIs.
