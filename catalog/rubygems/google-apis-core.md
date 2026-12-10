---
schema_version: 3
description: Common utility and base classes for legacy Google REST clients.
description_source: https://rubygems.org/api/v1/gems/google-apis-core.json
latest_known_version: 1.4.2
latest_known_version_source: https://rubygems.org/api/v1/gems/google-apis-core.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares faraday, a networking dependency that can perform requests when used.
aliases: []
registry: rubygems/google-apis-core
id: google-apis-core
name: google-apis-core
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
upstream_url: https://github.com/googleapis/google-api-ruby-client/tree/main/google-apis-core
dependencies:
  - target: rubygems/addressable
    constraint: ~> 2.9
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/google-apis-core/versions/1.4.2.json
    basis: declared
  - target: rubygems/faraday
    constraint: ~> 2.13
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/google-apis-core/versions/1.4.2.json
    basis: declared
  - target: rubygems/faraday-follow_redirects
    constraint: ~> 0.3
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/google-apis-core/versions/1.4.2.json
    basis: declared
  - target: rubygems/googleauth
    constraint: ~> 1.14
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/google-apis-core/versions/1.4.2.json
    basis: declared
  - target: rubygems/mini_mime
    constraint: ~> 1.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/google-apis-core/versions/1.4.2.json
    basis: declared
  - target: rubygems/multi_json
    constraint: ~> 1.21, >= 1.21.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/google-apis-core/versions/1.4.2.json
    basis: declared
  - target: rubygems/representable
    constraint: ~> 3.3, >= 3.3.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/google-apis-core/versions/1.4.2.json
    basis: declared
  - target: rubygems/retriable
    constraint: ">= 3.1, < 6.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/google-apis-core/versions/1.4.2.json
    basis: declared
---

The manifest declares faraday, a networking dependency that can perform requests when used.
