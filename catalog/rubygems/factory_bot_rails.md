---
schema_version: 3
description: factory_bot_rails provides integration between factory_bot and Rails 6.1 or newer.
description_source: https://rubygems.org/api/v1/gems/factory_bot_rails.json
latest_known_version: 6.5.1
latest_known_version_source: https://rubygems.org/api/v1/gems/factory_bot_rails.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Rails integration for factory_bot; test utility.
aliases: []
registry: rubygems/factory_bot_rails
id: factory_bot_rails
name: factory_bot_rails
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
    - url: https://raw.githubusercontent.com/thoughtbot/factory_bot_rails/v6.5.1/lib/factory_bot_rails/railtie.rb
      title: thoughtbot/factory_bot_rails v6.5.1 railtie.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        config.after_initialize do |app|
              FactoryBot.find_definitions
              Reloader.new(app).run
              app.config.factory_bot.validator.run
    - url: https://raw.githubusercontent.com/thoughtbot/factory_bot_rails/v6.5.1/lib/factory_bot_rails/railtie.rb
      title: thoughtbot/factory_bot_rails v6.5.1 railtie.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        class Railtie < Rails::Railtie
            config.factory_bot = ActiveSupport::OrderedOptions.new
            config.factory_bot.definition_file_paths = FactoryBot.definition_file_paths
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/thoughtbot/factory_bot_rails/v6.5.1/lib/factory_bot_rails/railtie.rb
      title: thoughtbot/factory_bot_rails v6.5.1 railtie.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        config.after_initialize do |app|
              FactoryBot.find_definitions
              Reloader.new(app).run
              app.config.factory_bot.validator.run
    - url: https://raw.githubusercontent.com/thoughtbot/factory_bot_rails/v6.5.1/lib/factory_bot_rails/railtie.rb
      title: thoughtbot/factory_bot_rails v6.5.1 railtie.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        class Railtie < Rails::Railtie
            config.factory_bot = ActiveSupport::OrderedOptions.new
            config.factory_bot.definition_file_paths = FactoryBot.definition_file_paths
summary: The Rails integration registers fixture paths, loads factory definitions and configures reloading. A test that later saves a model uses the model’s database settings.
last_verified: 2026-12-09
confidence: primary
upstream_url: https://github.com/thoughtbot/factory_bot_rails
dependencies:
  - target: rubygems/factory_bot
    constraint: ~> 6.5
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/factory_bot_rails/versions/6.5.1.json
    basis: declared
    relationship: context
    scope: The initialization hook calls FactoryBot.find_definitions. Saving an instance is a separate test operation.
  - target: rubygems/railties
    constraint: ">= 6.1.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/factory_bot_rails/versions/6.5.1.json
    basis: declared
    relationship: context
    scope: The Railtie configures fixture paths and reloads factory definitions during application initialization.
---

The Rails integration registers fixture paths, loads factory definitions and configures reloading. A test that later saves a model uses the model’s database settings.
