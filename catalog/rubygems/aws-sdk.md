---
schema_version: 3
description: The official AWS SDK for Ruby.
description_source: https://rubygems.org/api/v1/gems/aws-sdk.json
latest_known_version: 3.3.0
latest_known_version_source: https://rubygems.org/api/v1/gems/aws-sdk.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: direct
  reason: Meta gem for the AWS SDK; aws-sdk-core sends HTTPS requests via Net::HTTP/openssl (SigV4 itself is HMAC).
aliases: []
registry: rubygems/aws-sdk
id: aws-sdk
name: aws-sdk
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
summary: Meta gem for the AWS SDK; aws-sdk-core sends HTTPS requests via Net::HTTP/openssl (SigV4 itself is HMAC).
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/aws/aws-sdk-ruby/tree/version-3/gems/aws-sdk
dependencies:
  - target: rubygems/aws-sdk-resources
    constraint: ~> 3
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk/versions/3.3.0.json
    basis: declared
---

Meta gem for the AWS SDK; aws-sdk-core sends HTTPS requests via Net::HTTP/openssl (SigV4 itself is HMAC).
