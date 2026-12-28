---
schema_version: 3
description: "Typhoeus runs HTTP requests in parallel from Ruby."
description_source: https://rubygems.org/api/v1/gems/typhoeus.json
latest_known_version: 1.8.0
latest_known_version_source: https://rubygems.org/api/v1/gems/typhoeus.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Parallel HTTP client running requests through ethon/libcurl.
aliases: []
registry: rubygems/typhoeus
id: typhoeus
name: typhoeus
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
summary: Parallel HTTP client running requests through ethon/libcurl.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/typhoeus/typhoeus/tree/v1.8.0
dependencies:
  - target: rubygems/ethon
    constraint: ">= 0.19.2, < 0.20.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/typhoeus/versions/1.8.0.json
    basis: declared
---

Parallel HTTP client running requests through ethon/libcurl.
