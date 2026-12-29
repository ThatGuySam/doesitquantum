---
schema_version: 3
description: Automatic Rails code style checking tool.
description_source: https://rubygems.org/api/v1/gems/rubocop-rails.json
latest_known_version: 2.38.0
latest_known_version_source: https://rubygems.org/api/v1/gems/rubocop-rails.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: build-time-only
  reason: RuboCop lint cops for Rails; dev tooling.
aliases: []
registry: rubygems/rubocop-rails
id: rubocop-rails
name: rubocop-rails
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
  sources:
    - url: https://raw.githubusercontent.com/rubocop/rubocop-rails/v2.38.0/lib/rubocop-rails.rb
      title: rubocop/rubocop-rails v2.38.0 rubocop-rails.rb
      published: null
      accessed: 2026-12-29
      quote: require 'active_support/inflector'
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/rubocop/rubocop-rails/v2.38.0/lib/rubocop-rails.rb
      title: rubocop/rubocop-rails v2.38.0 rubocop-rails.rb
      published: null
      accessed: 2026-12-29
      quote: require 'active_support/inflector'
summary: RuboCop Rails loads Active Support’s inflector for Rails lint rules. This dependency serves local source analysis.
last_verified: 2026-12-09
confidence: primary
upstream_url: https://github.com/rubocop/rubocop-rails/
dependencies:
  - target: rubygems/activesupport
    constraint: ">= 4.2.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rubocop-rails/versions/2.38.0.json
    basis: declared
    relationship: context
    scope: Rails lint rules import active_support/inflector to transform names during source analysis.
  - target: rubygems/lint_roller
    constraint: ~> 1.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rubocop-rails/versions/2.38.0.json
    basis: declared
  - target: rubygems/rack
    constraint: ">= 1.1"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rubocop-rails/versions/2.38.0.json
    basis: declared
  - target: rubygems/rubocop
    constraint: ">= 1.89.0, < 2.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rubocop-rails/versions/2.38.0.json
    basis: declared
  - target: rubygems/rubocop-ast
    constraint: ">= 1.44.0, < 2.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rubocop-rails/versions/2.38.0.json
    basis: declared
---

RuboCop Rails loads Active Support’s inflector for Rails lint rules. This dependency serves local source analysis.
