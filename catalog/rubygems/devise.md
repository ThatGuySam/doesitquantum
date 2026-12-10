---
schema_version: 3
description: Flexible authentication solution for Rails with Warden.
description_source: https://rubygems.org/api/v1/gems/devise.json
latest_known_version: 5.0.4
latest_known_version_source: https://rubygems.org/api/v1/gems/devise.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: rubygems/devise
dependencies:
  - target: rubygems/bcrypt
    constraint: ~> 3.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/devise/versions/5.0.4.json
    basis: declared
  - target: rubygems/orm_adapter
    constraint: ~> 0.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/devise/versions/5.0.4.json
    basis: declared
  - target: rubygems/railties
    constraint: ">= 7.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/devise/versions/5.0.4.json
    basis: declared
  - target: rubygems/responders
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/devise/versions/5.0.4.json
    basis: declared
  - target: rubygems/warden
    constraint: ~> 1.2.3
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/devise/versions/5.0.4.json
    basis: declared
id: "devise"
name: "devise"
kind: "package"
ecosystem: "rubygems"
vendor: "heartcombo"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/devise.json"
      title: "RubyGems publisher metadata for devise"
      published: null
      accessed: "2026-12-03"
      quote: "Flexible authentication solution for Rails with Warden"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/devise.json"
      title: "RubyGems publisher metadata for devise"
      published: null
      accessed: "2026-12-03"
      quote: "Flexible authentication solution for Rails with Warden"
summary: "Handles Rails authentication and delegates optional OAuth strategies."
last_verified: "2026-12-03"
confidence: "primary"
---

Handles Rails authentication and delegates optional OAuth strategies.
