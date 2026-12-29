---
schema_version: 3
description: "Factory Bot defines reusable factories for creating Ruby objects in tests."
description_source: https://rubygems.org/api/v1/gems/factory_bot.json
latest_known_version: 6.7.0
latest_known_version_source: https://rubygems.org/api/v1/gems/factory_bot.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: unreviewed
  phase: build
  reason: Saving a test record can use a database adapter selected by the application.
aliases: []
registry: rubygems/factory_bot
id: factory_bot
name: factory_bot
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Any TLS key exchange on this path depends on the selected model’s database adapter.
  sources:
    - url: https://raw.githubusercontent.com/thoughtbot/factory_bot/v6.7.0/lib/factory_bot/configuration.rb
      title: thoughtbot/factory_bot v6.7.0 configuration.rb
      published: null
      accessed: 2026-12-29
      quote: to_create(&:save!)
    - url: https://raw.githubusercontent.com/thoughtbot/factory_bot/v6.7.0/GETTING_STARTED.md
      title: thoughtbot/factory_bot v6.7.0 GETTING_STARTED.md
      published: null
      accessed: 2026-12-29
      quote: |-
        After calling `FactoryBot.lint`, you'll likely want to clear out the
        database, as records will most likely be created. The provided example above
        uses an sql transaction and rollback to leave the database clean.
    - url: https://raw.githubusercontent.com/thoughtbot/factory_bot/v6.7.0/lib/factory_bot.rb
      title: thoughtbot/factory_bot v6.7.0 factory_bot.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        require "active_support"
        require "active_support/core_ext/module/delegation"
        require "active_support/core_ext/module/attribute_accessors"
        require "active_support/deprecation"
        require "active_support/notifications"
    - url: https://raw.githubusercontent.com/rails/rails/v8.1.4.1/activerecord/lib/active_record/persistence.rb
      title: rails/rails v8.1.4.1 persistence.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        def save!(**options, &block)
              create_or_update(**options, &block) || raise(RecordNotSaved.new("Failed to save the record", self))
    - url: https://raw.githubusercontent.com/rails/rails/v8.1.4.1/guides/source/configuring.md
      title: rails/rails v8.1.4.1 configuring.md
      published: null
      accessed: 2026-12-29
      quote: 'ENV["DATABASE_URL"] # => "postgresql://localhost/blog_development?pool=5"'
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Server authentication on this path depends on the selected model’s database adapter.
  sources:
    - url: https://raw.githubusercontent.com/thoughtbot/factory_bot/v6.7.0/lib/factory_bot/configuration.rb
      title: thoughtbot/factory_bot v6.7.0 configuration.rb
      published: null
      accessed: 2026-12-29
      quote: to_create(&:save!)
    - url: https://raw.githubusercontent.com/thoughtbot/factory_bot/v6.7.0/GETTING_STARTED.md
      title: thoughtbot/factory_bot v6.7.0 GETTING_STARTED.md
      published: null
      accessed: 2026-12-29
      quote: |-
        After calling `FactoryBot.lint`, you'll likely want to clear out the
        database, as records will most likely be created. The provided example above
        uses an sql transaction and rollback to leave the database clean.
    - url: https://raw.githubusercontent.com/thoughtbot/factory_bot/v6.7.0/lib/factory_bot.rb
      title: thoughtbot/factory_bot v6.7.0 factory_bot.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        require "active_support"
        require "active_support/core_ext/module/delegation"
        require "active_support/core_ext/module/attribute_accessors"
        require "active_support/deprecation"
        require "active_support/notifications"
    - url: https://raw.githubusercontent.com/rails/rails/v8.1.4.1/activerecord/lib/active_record/persistence.rb
      title: rails/rails v8.1.4.1 persistence.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        def save!(**options, &block)
              create_or_update(**options, &block) || raise(RecordNotSaved.new("Failed to save the record", self))
    - url: https://raw.githubusercontent.com/rails/rails/v8.1.4.1/guides/source/configuring.md
      title: rails/rails v8.1.4.1 configuring.md
      published: null
      accessed: 2026-12-29
      quote: 'ENV["DATABASE_URL"] # => "postgresql://localhost/blog_development?pool=5"'
summary: Factory Bot’s create strategy calls save! by default. An Active Record model may use a network database or a local store. The build strategy returns an unsaved object.
last_verified: 2026-12-09
confidence: primary
upstream_url: https://github.com/thoughtbot/factory_bot
dependencies:
  - target: rubygems/activesupport
    constraint: ">= 7.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/factory_bot/versions/6.7.0.json
    basis: declared
    relationship: context
    scope: Factory Bot imports delegation, attribute accessors and notifications. Persistence belongs to the supplied model.
---

Factory Bot’s create strategy calls save! by default. An Active Record model may use a network database or a local store. The build strategy returns an unsaved object.
