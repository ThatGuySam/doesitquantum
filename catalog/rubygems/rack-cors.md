---
schema_version: 3
description: Middleware that will make Rack-based apps CORS compatible.
description_source: https://rubygems.org/api/v1/gems/rack-cors.json
latest_known_version: 3.0.0
latest_known_version_source: https://rubygems.org/api/v1/gems/rack-cors.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Rack middleware that sets CORS headers; opens no connections.
aliases: []
registry: rubygems/rack-cors
id: rack-cors
name: rack-cors
kind: package
ecosystem: rubygems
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
summary: Rack middleware that sets CORS headers; opens no connections.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/cyu/rack-cors
dependencies:
  - target: rubygems/logger
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rack-cors/versions/3.0.0.json
    basis: declared
  - target: rubygems/rack
    constraint: ">= 3.0.14"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rack-cors/versions/3.0.0.json
    basis: declared
---

Rack middleware that sets CORS headers; opens no connections.
