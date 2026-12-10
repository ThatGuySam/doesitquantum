---
schema_version: 3
description: google-cloud-env provides information on the Google Cloud Platform hosting environment.
description_source: https://rubygems.org/api/v1/gems/google-cloud-env.json
latest_known_version: 2.4.3
latest_known_version_source: https://rubygems.org/api/v1/gems/google-cloud-env.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares faraday, a networking dependency that can perform requests when used.
aliases: []
registry: rubygems/google-cloud-env
id: google-cloud-env
name: google-cloud-env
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
upstream_url: https://github.com/googleapis/ruby-cloud-env
dependencies:
  - target: rubygems/base64
    constraint: ~> 0.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/google-cloud-env/versions/2.4.3.json
    basis: declared
  - target: rubygems/faraday
    constraint: ">= 1.0, < 3.a"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/google-cloud-env/versions/2.4.3.json
    basis: declared
---

The manifest declares faraday, a networking dependency that can perform requests when used.
