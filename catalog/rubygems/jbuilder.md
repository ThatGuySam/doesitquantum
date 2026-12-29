---
schema_version: 3
description: Create JSON structures via a Builder-style DSL.
description_source: https://rubygems.org/api/v1/gems/jbuilder.json
latest_known_version: 2.15.1
latest_known_version_source: https://rubygems.org/api/v1/gems/jbuilder.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: dependency
  phase: runtime
  reason: Jbuilder can read and write a networked cache through the application’s Rails cache configuration.
aliases: []
registry: rubygems/jbuilder
id: jbuilder
name: jbuilder
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Any TLS key exchange on this path depends on the application’s configured cache client.
  sources:
    - url: https://raw.githubusercontent.com/rails/jbuilder/v2.15.1/lib/jbuilder/jbuilder_template.rb
      title: rails/jbuilder v2.15.1 jbuilder_template.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        def cache!(key=nil, options={})
            if @context.controller.perform_caching
              value = _cache_fragment_for(key, options) do
    - url: https://raw.githubusercontent.com/rails/jbuilder/v2.15.1/lib/jbuilder/jbuilder_template.rb
      title: rails/jbuilder v2.15.1 jbuilder_template.rb
      published: null
      accessed: 2026-12-29
      quote: ::Rails.cache.read(key, options)
    - url: https://raw.githubusercontent.com/rails/jbuilder/v2.15.1/lib/jbuilder/jbuilder_template.rb
      title: rails/jbuilder v2.15.1 jbuilder_template.rb
      published: null
      accessed: 2026-12-29
      quote: ::Rails.cache.write(key, value, options)
    - url: https://raw.githubusercontent.com/rails/jbuilder/v2.15.1/lib/jbuilder/railtie.rb
      title: rails/jbuilder v2.15.1 railtie.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        ActiveSupport.on_load :action_view do
                ActionView::Template.register_template_handler :jbuilder, JbuilderHandler
    - url: https://raw.githubusercontent.com/rails/rails/v8.1.4.1/guides/source/caching_with_rails.md
      title: rails/rails v8.1.4.1 caching_with_rails.md
      published: null
      accessed: 2026-12-29
      quote: 'config.cache_store = :redis_cache_store, { url: ENV["REDIS_URL"] }'
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Server authentication on this path depends on the application’s configured cache client.
  sources:
    - url: https://raw.githubusercontent.com/rails/jbuilder/v2.15.1/lib/jbuilder/jbuilder_template.rb
      title: rails/jbuilder v2.15.1 jbuilder_template.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        def cache!(key=nil, options={})
            if @context.controller.perform_caching
              value = _cache_fragment_for(key, options) do
    - url: https://raw.githubusercontent.com/rails/jbuilder/v2.15.1/lib/jbuilder/jbuilder_template.rb
      title: rails/jbuilder v2.15.1 jbuilder_template.rb
      published: null
      accessed: 2026-12-29
      quote: ::Rails.cache.read(key, options)
    - url: https://raw.githubusercontent.com/rails/jbuilder/v2.15.1/lib/jbuilder/jbuilder_template.rb
      title: rails/jbuilder v2.15.1 jbuilder_template.rb
      published: null
      accessed: 2026-12-29
      quote: ::Rails.cache.write(key, value, options)
    - url: https://raw.githubusercontent.com/rails/jbuilder/v2.15.1/lib/jbuilder/railtie.rb
      title: rails/jbuilder v2.15.1 railtie.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        ActiveSupport.on_load :action_view do
                ActionView::Template.register_template_handler :jbuilder, JbuilderHandler
    - url: https://raw.githubusercontent.com/rails/rails/v8.1.4.1/guides/source/caching_with_rails.md
      title: rails/rails v8.1.4.1 caching_with_rails.md
      published: null
      accessed: 2026-12-29
      quote: 'config.cache_store = :redis_cache_store, { url: ENV["REDIS_URL"] }'
summary: Building JSON is local. With controller caching enabled, Jbuilder’s cache! can read and write a Rails cache backed by a network service such as Redis.
last_verified: 2026-12-09
confidence: primary
upstream_url: https://github.com/rails/jbuilder/tree/v2.15.1
dependencies:
  - target: rubygems/actionview
    constraint: ">= 7.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/jbuilder/versions/2.15.1.json
    basis: declared
    relationship: context
    scope: Action View registers the Jbuilder template handler. The configured Rails cache store handles fragment storage.
  - target: rubygems/activesupport
    constraint: ">= 7.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/jbuilder/versions/2.15.1.json
    basis: declared
---

Building JSON is local. With controller caching enabled, Jbuilder’s cache! can read and write a Rails cache backed by a network service such as Redis.
