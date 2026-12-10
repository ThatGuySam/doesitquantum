---
schema_version: 3
description: Secret User Agent of HTTP.
description_source: https://rubygems.org/api/v1/gems/sawyer.json
latest_known_version: 0.9.3
latest_known_version_source: https://rubygems.org/api/v1/gems/sawyer.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares faraday, a networking dependency that can perform requests when used.
aliases: []
registry: rubygems/sawyer
id: sawyer
name: sawyer
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The manifest declares faraday, a networking dependency that can perform requests when used.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/lostisland/sawyer
dependencies:
  - target: rubygems/addressable
    constraint: ">= 2.3.5"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sawyer/versions/0.9.3.json
    basis: declared
  - target: rubygems/faraday
    constraint: ">= 0.17.3, < 3"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sawyer/versions/0.9.3.json
    basis: declared
---

The manifest declares faraday, a networking dependency that can perform requests when used.
