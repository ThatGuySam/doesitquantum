---
schema_version: 3
description: Faraday adapter for Excon.
description_source: https://rubygems.org/api/v1/gems/faraday-excon.json
latest_known_version: 2.4.0
latest_known_version_source: https://rubygems.org/api/v1/gems/faraday-excon.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares excon, a networking dependency that can perform requests when used.
aliases: []
registry: rubygems/faraday-excon
id: faraday-excon
name: faraday-excon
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
summary: The manifest declares excon, a networking dependency that can perform requests when used.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/excon/faraday-excon
dependencies:
  - target: rubygems/excon
    constraint: ">= 1.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/faraday-excon/versions/2.4.0.json
    basis: declared
  - target: rubygems/faraday
    constraint: ">= 2.11.0, < 3"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/faraday-excon/versions/2.4.0.json
    basis: declared
---

The manifest declares excon, a networking dependency that can perform requests when used.
