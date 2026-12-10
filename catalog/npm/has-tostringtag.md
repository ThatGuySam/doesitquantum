---
schema_version: 3
description: Determine if the JS environment has `Symbol.toStringTag` support.
description_source: https://registry.npmjs.org/has-tostringtag/latest
latest_known_version: 1.0.2
latest_known_version_source: https://registry.npmjs.org/has-tostringtag/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Feature-detects Symbol.toStringTag; pure in-process check.
aliases: []
registry: npm/has-tostringtag
id: has-tostringtag
name: has-tostringtag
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
summary: Feature-detects Symbol.toStringTag; pure in-process check.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/inspect-js/has-tostringtag.git
dependencies:
  - target: npm/has-symbols
    constraint: ^1.0.3
    usage: runtime
    source: https://registry.npmjs.org/has-tostringtag/1.0.2
    basis: declared
---

Feature-detects Symbol.toStringTag; pure in-process check.
