---
schema_version: 3
description: Store information about any JS value in a side channel, using a Map.
description_source: https://registry.npmjs.org/side-channel-map/latest
latest_known_version: 1.0.1
latest_known_version_source: https://registry.npmjs.org/side-channel-map/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Map-based side-channel store; pure in-process utility.
aliases: []
registry: npm/side-channel-map
id: side-channel-map
name: side-channel-map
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
summary: Map-based side-channel store; pure in-process utility.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/ljharb/side-channel-map.git
dependencies:
  - target: npm/call-bound
    constraint: ^1.0.2
    usage: runtime
    source: https://registry.npmjs.org/side-channel-map/1.0.1
    basis: declared
  - target: npm/es-errors
    constraint: ^1.3.0
    usage: runtime
    source: https://registry.npmjs.org/side-channel-map/1.0.1
    basis: declared
  - target: npm/get-intrinsic
    constraint: ^1.2.5
    usage: runtime
    source: https://registry.npmjs.org/side-channel-map/1.0.1
    basis: declared
  - target: npm/object-inspect
    constraint: ^1.13.3
    usage: runtime
    source: https://registry.npmjs.org/side-channel-map/1.0.1
    basis: declared
---

Map-based side-channel store; pure in-process utility.
