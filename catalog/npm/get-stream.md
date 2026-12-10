---
schema_version: 3
description: Get a stream as a string, Buffer, ArrayBuffer or array.
description_source: https://registry.npmjs.org/get-stream/latest
latest_known_version: 9.0.1
latest_known_version_source: https://registry.npmjs.org/get-stream/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Consumes an existing stream into a string or buffer; opens no connections itself.
aliases: []
registry: npm/get-stream
id: get-stream
name: get-stream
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
summary: Consumes an existing stream into a string or buffer; opens no connections itself.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/sindresorhus/get-stream.git
dependencies:
  - target: npm/@sec-ant/readable-stream
    constraint: ^0.4.1
    usage: runtime
    source: https://registry.npmjs.org/get-stream/9.0.1
    basis: declared
  - target: npm/is-stream
    constraint: ^4.0.1
    usage: runtime
    source: https://registry.npmjs.org/get-stream/9.0.1
    basis: declared
---

Consumes an existing stream into a string or buffer; opens no connections itself.
