---
schema_version: 3
description: Node.js Buffer API, for the browser.
description_source: https://registry.npmjs.org/buffer/latest
latest_known_version: 6.0.3
latest_known_version_source: https://registry.npmjs.org/buffer/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Browser polyfill of the Node.js Buffer API; pure computation.
aliases: []
registry: npm/buffer
id: buffer
name: buffer
kind: package
ecosystem: npm
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Browser polyfill of the Node.js Buffer API; pure computation.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/feross/buffer
dependencies:
  - target: npm/base64-js
    constraint: ^1.3.1
    usage: runtime
    source: https://registry.npmjs.org/buffer/6.0.3
    basis: declared
  - target: npm/ieee754
    constraint: ^1.2.1
    usage: runtime
    source: https://registry.npmjs.org/buffer/6.0.3
    basis: declared
---

Browser polyfill of the Node.js Buffer API; pure computation.
