---
schema_version: 3
description: Simple, efficient background processing for Ruby.
description_source: https://rubygems.org/api/v1/gems/sidekiq.json
latest_known_version: 8.1.8
latest_known_version_source: https://rubygems.org/api/v1/gems/sidekiq.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Background job processor that talks to Redis through redis-client (optionally over TLS).
aliases: []
registry: rubygems/sidekiq
id: sidekiq
name: sidekiq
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
summary: Background job processor that talks to Redis through redis-client (optionally over TLS).
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/sidekiq/sidekiq
dependencies:
  - target: rubygems/connection_pool
    constraint: ">= 3.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sidekiq/versions/8.1.8.json
    basis: declared
  - target: rubygems/json
    constraint: ">= 2.16.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sidekiq/versions/8.1.8.json
    basis: declared
  - target: rubygems/logger
    constraint: ">= 1.7.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sidekiq/versions/8.1.8.json
    basis: declared
  - target: rubygems/rack
    constraint: ">= 3.2.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sidekiq/versions/8.1.8.json
    basis: declared
  - target: rubygems/redis-client
    constraint: ">= 0.29.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sidekiq/versions/8.1.8.json
    basis: declared
---

Background job processor that talks to Redis through redis-client (optionally over TLS).
