---
schema_version: 3
description: "Shoulda Matchers provides Rails test assertions for RSpec and Minitest."
description_source: https://rubygems.org/api/v1/gems/shoulda-matchers.json
latest_known_version: 8.0.1
latest_known_version_source: https://rubygems.org/api/v1/gems/shoulda-matchers.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: unreviewed
  phase: build
  reason: Index assertions use the test model’s database connection, whose transport depends on the adapter.
aliases: []
registry: rubygems/shoulda-matchers
id: shoulda-matchers
name: shoulda-matchers
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Any TLS key exchange on this path depends on the configured database adapter.
  sources:
    - url: https://raw.githubusercontent.com/thoughtbot/shoulda-matchers/v8.0.1/lib/shoulda/matchers/active_record/have_db_index_matcher.rb
      title: thoughtbot/shoulda-matchers v8.0.1 have_db_index_matcher.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        def unsorted_indexes
                  model.connection.indexes(table_name)
    - url: https://raw.githubusercontent.com/thoughtbot/shoulda-matchers/v8.0.1/lib/shoulda/matchers/util.rb
      title: thoughtbot/shoulda-matchers v8.0.1 util.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        if defined?(ActiveSupport::Inflector) &&
                   ActiveSupport::Inflector.respond_to?(:deconstantize)

                  ActiveSupport::Inflector.deconstantize(path)
    - url: https://raw.githubusercontent.com/rails/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/postgresql/schema_statements.rb
      title: rails/rails v8.1.4.1 schema_statements.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        def indexes(table_name) # :nodoc:
                  scope = quoted_scope(table_name)

                  result = query(<<~SQL, "SCHEMA")
    - url: https://raw.githubusercontent.com/rails/rails/v8.1.4.1/guides/source/configuring.md
      title: rails/rails v8.1.4.1 configuring.md
      published: null
      accessed: 2026-12-29
      quote: 'ENV["DATABASE_URL"] # => "postgresql://localhost/blog_development?pool=5"'
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Server authentication on this path depends on the configured database adapter.
  sources:
    - url: https://raw.githubusercontent.com/thoughtbot/shoulda-matchers/v8.0.1/lib/shoulda/matchers/active_record/have_db_index_matcher.rb
      title: thoughtbot/shoulda-matchers v8.0.1 have_db_index_matcher.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        def unsorted_indexes
                  model.connection.indexes(table_name)
    - url: https://raw.githubusercontent.com/thoughtbot/shoulda-matchers/v8.0.1/lib/shoulda/matchers/util.rb
      title: thoughtbot/shoulda-matchers v8.0.1 util.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        if defined?(ActiveSupport::Inflector) &&
                   ActiveSupport::Inflector.respond_to?(:deconstantize)

                  ActiveSupport::Inflector.deconstantize(path)
    - url: https://raw.githubusercontent.com/rails/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/postgresql/schema_statements.rb
      title: rails/rails v8.1.4.1 schema_statements.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        def indexes(table_name) # :nodoc:
                  scope = quoted_scope(table_name)

                  result = query(<<~SQL, "SCHEMA")
    - url: https://raw.githubusercontent.com/rails/rails/v8.1.4.1/guides/source/configuring.md
      title: rails/rails v8.1.4.1 configuring.md
      published: null
      accessed: 2026-12-29
      quote: 'ENV["DATABASE_URL"] # => "postgresql://localhost/blog_development?pool=5"'
summary: The have_db_index matcher asks the model’s database connection for indexes. The adapter may query a network database or use a local store.
last_verified: 2026-12-09
confidence: primary
upstream_url: https://github.com/thoughtbot/shoulda-matchers
dependencies:
  - target: rubygems/activesupport
    constraint: ">= 7.2"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/shoulda-matchers/versions/8.0.1.json
    basis: declared
    relationship: context
    scope: The matcher utilities use Active Support inflection for Ruby constant names. The model provides the database connection.
---

The have_db_index matcher asks the model’s database connection for indexes. The adapter may query a network database or use a local store.
