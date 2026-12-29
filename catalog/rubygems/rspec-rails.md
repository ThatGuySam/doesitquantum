---
schema_version: 3
description: rspec-rails integrates the Rails testing helpers into RSpec.
description_source: https://rubygems.org/api/v1/gems/rspec-rails.json
latest_known_version: 8.1.2
latest_known_version_source: https://rubygems.org/api/v1/gems/rspec-rails.json
latest_known_version_checked: 2026-12-25
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: dependency
  phase: build
  reason: System specs drive a browser against a web server using Capybara and a configured driver.
aliases: []
registry: rubygems/rspec-rails
id: rspec-rails
name: rspec-rails
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Any TLS key exchange on this path depends on the system test’s browser and web server.
  sources:
    - url: https://raw.githubusercontent.com/rspec/rspec-rails/v8.1.2/lib/rspec/rails/example/system_example_group.rb
      title: rspec/rspec-rails v8.1.2 system_example_group.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        System test integration has a hard
                    dependency on a webserver and `capybara`, please add capybara to
                    your Gemfile and configure a webserver (e.g. `Capybara.server =
                    :puma`) before attempting to use system specs.
    - url: https://raw.githubusercontent.com/rspec/rspec-rails/v8.1.2/lib/rspec/rails/example/system_example_group.rb
      title: rspec/rspec-rails v8.1.2 system_example_group.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        # Default driver to assign if none specified.
              DEFAULT_DRIVER = :selenium_chrome_headless
    - url: https://raw.githubusercontent.com/rspec/rspec-rails/v8.1.2/lib/rspec/rails/example/system_example_group.rb
      title: rspec/rspec-rails v8.1.2 system_example_group.rb
      published: null
      accessed: 2026-12-29
      quote: driven_by(DEFAULT_DRIVER) unless @driver
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Server authentication on this path depends on the system test’s browser and web server.
  sources:
    - url: https://raw.githubusercontent.com/rspec/rspec-rails/v8.1.2/lib/rspec/rails/example/system_example_group.rb
      title: rspec/rspec-rails v8.1.2 system_example_group.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        System test integration has a hard
                    dependency on a webserver and `capybara`, please add capybara to
                    your Gemfile and configure a webserver (e.g. `Capybara.server =
                    :puma`) before attempting to use system specs.
    - url: https://raw.githubusercontent.com/rspec/rspec-rails/v8.1.2/lib/rspec/rails/example/system_example_group.rb
      title: rspec/rspec-rails v8.1.2 system_example_group.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        # Default driver to assign if none specified.
              DEFAULT_DRIVER = :selenium_chrome_headless
    - url: https://raw.githubusercontent.com/rspec/rspec-rails/v8.1.2/lib/rspec/rails/example/system_example_group.rb
      title: rspec/rspec-rails v8.1.2 system_example_group.rb
      published: null
      accessed: 2026-12-29
      quote: driven_by(DEFAULT_DRIVER) unless @driver
summary: RSpec Rails system specs require Capybara and a web server. The default driver uses headless Chrome through Selenium unless the test chooses another driver. TLS depends on the browser and server.
last_verified: 2026-12-09
confidence: primary
upstream_url: https://github.com/rspec/rspec-rails
dependencies:
  - target: rubygems/actionpack
    constraint: ">= 7.2"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rspec-rails/versions/8.1.2.json
    basis: declared
  - target: rubygems/activesupport
    constraint: ">= 7.2"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rspec-rails/versions/8.1.2.json
    basis: declared
  - target: rubygems/railties
    constraint: ">= 7.2"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rspec-rails/versions/8.1.2.json
    basis: declared
  - target: rubygems/rspec-core
    constraint: ">= 3.13.0, < 5.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rspec-rails/versions/8.1.2.json
    basis: declared
  - target: rubygems/rspec-expectations
    constraint: ">= 3.13.0, < 5.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rspec-rails/versions/8.1.2.json
    basis: declared
  - target: rubygems/rspec-mocks
    constraint: ">= 3.13.0, < 5.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rspec-rails/versions/8.1.2.json
    basis: declared
  - target: rubygems/rspec-support
    constraint: ">= 3.13.0, < 5.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rspec-rails/versions/8.1.2.json
    basis: declared
---

RSpec Rails system specs require Capybara and a web server. The default driver uses headless Chrome through Selenium unless the test chooses another driver. TLS depends on the browser and server.
