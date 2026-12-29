---
schema_version: 3
description: A set of Rails responders to dry up your application.
description_source: https://rubygems.org/api/v1/gems/responders.json
latest_known_version: 3.2.1
latest_known_version_source: https://rubygems.org/api/v1/gems/responders.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Rails controller response helpers; no network code of its own.
aliases: []
registry: rubygems/responders
id: responders
name: responders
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
    - url: https://raw.githubusercontent.com/heartcombo/responders/v3.2.1/lib/action_controller/responder.rb
      title: heartcombo/responders v3.2.1 responder.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        delegate :head, :render, :redirect_to, to: :controller
            delegate :get?, :post?, :patch?, :put?, :delete?, to: :request
    - url: https://raw.githubusercontent.com/heartcombo/responders/v3.2.1/lib/responders.rb
      title: heartcombo/responders v3.2.1 responders.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        class Railtie < ::Rails::Railtie
            config.responders = ActiveSupport::OrderedOptions.new
            config.responders.flash_keys = [:notice, :alert]
            config.responders.namespace_lookup = false
            config.responders.error_status = :ok
            config.responders.redirect_status = :found
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/heartcombo/responders/v3.2.1/lib/action_controller/responder.rb
      title: heartcombo/responders v3.2.1 responder.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        delegate :head, :render, :redirect_to, to: :controller
            delegate :get?, :post?, :patch?, :put?, :delete?, to: :request
    - url: https://raw.githubusercontent.com/heartcombo/responders/v3.2.1/lib/responders.rb
      title: heartcombo/responders v3.2.1 responders.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        class Railtie < ::Rails::Railtie
            config.responders = ActiveSupport::OrderedOptions.new
            config.responders.flash_keys = [:notice, :alert]
            config.responders.namespace_lookup = false
            config.responders.error_status = :ok
            config.responders.redirect_status = :found
summary: Responders selects how a Rails controller renders a response or issues a redirect. The application server and client handle the connection.
last_verified: 2026-12-09
confidence: primary
upstream_url: https://github.com/heartcombo/responders
dependencies:
  - target: rubygems/actionpack
    constraint: ">= 7.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/responders/versions/3.2.1.json
    basis: declared
    relationship: context
    scope: The responder delegates render and redirect_to to the request’s controller.
  - target: rubygems/railties
    constraint: ">= 7.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/responders/versions/3.2.1.json
    basis: declared
    relationship: context
    scope: The Railtie registers responder configuration and default response status codes.
---

Responders selects how a Rails controller renders a response or issues a redirect. The application server and client handle the connection.
