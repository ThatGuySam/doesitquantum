---
schema_version: 3
description: Combine 'pry' with 'byebug'.
description_source: https://rubygems.org/api/v1/gems/pry-byebug.json
latest_known_version: 3.12.0
latest_known_version_source: https://rubygems.org/api/v1/gems/pry-byebug.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Adds step debugging commands to pry; local debugging.
aliases: []
registry: rubygems/pry-byebug
id: pry-byebug
name: pry-byebug
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: no
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Adds step debugging commands to pry; local debugging.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/deivid-rodriguez/pry-byebug
dependencies:
  - target: rubygems/byebug
    constraint: ~> 13.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/pry-byebug/versions/3.12.0.json
    basis: declared
  - target: rubygems/pry
    constraint: ">= 0.13, < 0.17"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/pry-byebug/versions/3.12.0.json
    basis: declared
---

Adds step debugging commands to pry; local debugging.
