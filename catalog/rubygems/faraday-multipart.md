---
schema_version: 3
description: Perform multipart-post requests using Faraday.
description_source: https://rubygems.org/api/v1/gems/faraday-multipart.json
latest_known_version: 1.2.0
latest_known_version_source: https://rubygems.org/api/v1/gems/faraday-multipart.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Faraday middleware that builds multipart request bodies; requests are sent by Faraday and its adapter.
aliases: []
registry: rubygems/faraday-multipart
id: faraday-multipart
name: faraday-multipart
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
summary: Faraday middleware that builds multipart request bodies; requests are sent by Faraday and its adapter.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/lostisland/faraday-multipart
dependencies:
  - target: rubygems/multipart-post
    constraint: ~> 2.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/faraday-multipart/versions/1.2.0.json
    basis: declared
---

Faraday middleware that builds multipart request bodies; requests are sent by Faraday and its adapter.
