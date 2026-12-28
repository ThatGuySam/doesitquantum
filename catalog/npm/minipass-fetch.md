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
---

Minipass fetch uses Node.js HTTP and HTTPS client APIs.
