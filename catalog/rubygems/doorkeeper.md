---
schema_version: 3
description: Doorkeeper is an OAuth 2 provider for Rails and Grape.
description_source: https://rubygems.org/api/v1/gems/doorkeeper.json
latest_known_version: 5.9.10
latest_known_version_source: https://rubygems.org/api/v1/gems/doorkeeper.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: dependency
  reason: A documented dependency provides network or public-key operations.
aliases: []
registry: rubygems/doorkeeper
dependencies:
  - target: rubygems/railties
    constraint: ">= 5"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/doorkeeper/versions/5.9.10.json
    basis: declared
id: "doorkeeper"
name: "doorkeeper"
kind: "package"
ecosystem: "rubygems"
vendor: "doorkeeper-gem"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/doorkeeper.json"
      title: "RubyGems publisher metadata for doorkeeper"
      published: null
      accessed: "2026-12-03"
      quote: "Doorkeeper is an OAuth 2 provider for Rails and Grape."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://raw.githubusercontent.com/doorkeeper-gem/doorkeeper/v5.9.10/lib/doorkeeper/config.rb"
      title: "Doorkeeper 5.9.10 access token configuration"
      published: null
      accessed: "2026-12-24"
      quote: "default: \"Doorkeeper::OAuth::Helpers::UniqueToken\""
    - url: "https://rubygems.org/api/v1/gems/doorkeeper.json"
      title: "RubyGems publisher metadata for doorkeeper"
      published: null
      accessed: "2026-12-03"
      quote: "Doorkeeper is an OAuth 2 provider for Rails and Grape."
summary: "Provides OAuth server endpoints with opaque tokens by default."
last_verified: "2026-12-24"
confidence: "primary"
---

Provides OAuth server endpoints with opaque tokens by default.
