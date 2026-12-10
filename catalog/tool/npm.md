---
schema_version: 3
description: The npm CLI queries a configured package registry through npm-registry-fetch.
description_source: https://raw.githubusercontent.com/npm/cli/v12.2.3/package.json
latest_known_version: 12.2.3
latest_known_version_source: https://registry.npmjs.org/npm/12.2.3
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: The npm CLI queries a configured package registry through npm-registry-fetch.
aliases: []
id: npm
name: npm CLI registry client
kind: software
ecosystem: tool
vendor: npm
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  algorithm: null
  note: The installed transport, its settings and the peer determine the effective algorithm.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/npm/cli/v12.2.3/package.json
      title: npm CLI v12.2.3 production dependencies
      published: null
      accessed: 2026-12-10
      quote: '"npm-registry-fetch": "^20.0.1"'
signatures:
  status: unknown
  algorithm: null
  note: The installed transport, its settings and the peer determine the effective algorithm.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/npm/cli/v12.2.3/package.json
      title: npm CLI v12.2.3 production dependencies
      published: null
      accessed: 2026-12-10
      quote: '"npm-registry-fetch": "^20.0.1"'
summary: The npm CLI queries a configured package registry through npm-registry-fetch.
last_verified: 2026-12-10
confidence: primary
dependencies:
  - target: npm/npm-registry-fetch
    constraint: ^20.0.1
    source: https://registry.npmjs.org/npm/12.2.3
    basis: declared
    phase: runtime
    usage: runtime
---

The npm CLI queries a configured package registry through npm-registry-fetch.

[Upstream documentation](https://raw.githubusercontent.com/npm/cli/v12.2.3/package.json)
