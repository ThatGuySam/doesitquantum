---
schema_version: 3
description: A generalized Rack framework for multiple-provider authentication.
description_source: https://rubygems.org/api/v1/gems/omniauth.json
latest_known_version: 2.4.2
latest_known_version_source: https://rubygems.org/api/v1/gems/omniauth.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: OmniAuth core supplies Rack middleware and leaves external authentication to independently installed strategies.
aliases: []
registry: rubygems/omniauth
dependencies:
  - target: rubygems/hashie
    constraint: ">= 3.5.2"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/omniauth/versions/2.4.2.json
    basis: declared
  - target: rubygems/logger
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/omniauth/versions/2.4.2.json
    basis: declared
  - target: rubygems/rack
    constraint: ">= 2.2.8"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/omniauth/versions/2.4.2.json
    basis: declared
  - target: rubygems/rack-protection
    constraint: ">= 2.2.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/omniauth/versions/2.4.2.json
    basis: declared
id: "omniauth"
name: "omniauth"
kind: "package"
ecosystem: "rubygems"
vendor: "omniauth"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://rubygems.org/api/v1/gems/omniauth.json
      title: RubyGems publisher metadata for omniauth
      published: null
      accessed: 2026-12-03
      quote: A generalized Rack framework for multiple-provider authentication.
    - url: https://raw.githubusercontent.com/omniauth/omniauth/v2.4.2/README.md
      title: OmniAuth 2.4.2 upstream README
      published: null
      accessed: 2026-12-10
      quote: These strategies are generally released individually as RubyGems
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://rubygems.org/api/v1/gems/omniauth.json
      title: RubyGems publisher metadata for omniauth
      published: null
      accessed: 2026-12-03
      quote: A generalized Rack framework for multiple-provider authentication.
    - url: https://raw.githubusercontent.com/omniauth/omniauth/v2.4.2/README.md
      title: OmniAuth 2.4.2 upstream README
      published: null
      accessed: 2026-12-10
      quote: These strategies are generally released individually as RubyGems
summary: "Dispatches authentication to separately installed provider strategies."
last_verified: 2026-12-10
confidence: "primary"
---

Dispatches authentication to separately installed provider strategies.
