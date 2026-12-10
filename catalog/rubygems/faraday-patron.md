---
schema_version: 3
description: Faraday adapter for Patron.
description_source: https://rubygems.org/api/v1/gems/faraday-patron.json
latest_known_version: 2.0.2
latest_known_version_source: https://rubygems.org/api/v1/gems/faraday-patron.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Faraday adapter that sends requests via Patron (libcurl).
aliases: []
registry: rubygems/faraday-patron
id: faraday-patron
name: faraday-patron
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
summary: Faraday adapter that sends requests via Patron (libcurl).
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/lostisland/faraday-patron
dependencies:
  - target: rubygems/patron
    constraint: ">= 0.4.2"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/faraday-patron/versions/2.0.2.json
    basis: declared
---

Faraday adapter that sends requests via Patron (libcurl).
