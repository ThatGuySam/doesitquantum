---
schema_version: 3
description: Faraday adapter for Em::Http.
description_source: https://rubygems.org/api/v1/gems/faraday-em_http.json
latest_known_version: 2.0.1
latest_known_version_source: https://rubygems.org/api/v1/gems/faraday-em_http.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares faraday, a networking dependency that can perform requests when used.
aliases: []
registry: rubygems/faraday-em_http
id: faraday-em_http
name: faraday-em_http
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
upstream_url: https://github.com/lostisland/faraday-em_http
dependencies:
  - target: rubygems/em-http-request
    constraint: ">= 1.1"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/faraday-em_http/versions/2.0.1.json
    basis: declared
  - target: rubygems/faraday
    constraint: ~> 2.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/faraday-em_http/versions/2.0.1.json
    basis: declared
---

The manifest declares faraday, a networking dependency that can perform requests when used.
