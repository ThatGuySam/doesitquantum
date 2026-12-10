---
schema_version: 3
description: An authentication library compatible with all Rack-based frameworks.
description_source: https://rubygems.org/api/v1/gems/warden.json
latest_known_version: 1.2.9
latest_known_version_source: https://rubygems.org/api/v1/gems/warden.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Rack authentication framework; strategies run in-process and it opens no connections.
aliases: []
registry: rubygems/warden
id: warden
name: warden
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
summary: Rack authentication framework; strategies run in-process and it opens no connections.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/hassox/warden
dependencies:
  - target: rubygems/rack
    constraint: ">= 2.0.9"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/warden/versions/1.2.9.json
    basis: declared
---

Rack authentication framework; strategies run in-process and it opens no connections.
