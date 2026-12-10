---
schema_version: 3
description: Official AWS Ruby gem for Amazon Simple Systems Manager (SSM) (Amazon SSM).
description_source: https://rubygems.org/api/v1/gems/aws-sdk-ssm.json
latest_known_version: 1.238.0
latest_known_version_source: https://rubygems.org/api/v1/gems/aws-sdk-ssm.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares aws-sdk-core, a networking dependency that can perform requests when used.
aliases: []
registry: rubygems/aws-sdk-ssm
id: aws-sdk-ssm
name: aws-sdk-ssm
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
summary: The manifest declares aws-sdk-core, a networking dependency that can perform requests when used.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/aws/aws-sdk-ruby/tree/version-3/gems/aws-sdk-ssm
dependencies:
  - target: rubygems/aws-sdk-core
    constraint: ~> 3, >= 3.274.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk-ssm/versions/1.238.0.json
    basis: declared
  - target: rubygems/aws-sigv4
    constraint: ~> 1.5
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk-ssm/versions/1.238.0.json
    basis: declared
---

The manifest declares aws-sdk-core, a networking dependency that can perform requests when used.
