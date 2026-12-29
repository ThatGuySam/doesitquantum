---
schema_version: 3
description: This gem provides jQuery and the jQuery-ujs driver for your Rails 4+ application.
description_source: https://rubygems.org/api/v1/gems/jquery-rails.json
latest_known_version: 4.6.1
latest_known_version_source: https://rubygems.org/api/v1/gems/jquery-rails.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: dependency
  phase: runtime
  reason: The bundled UJS driver sends matching forms and links through browser AJAX when a page enables it.
aliases: []
registry: rubygems/jquery-rails
id: jquery-rails
name: jquery-rails
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Any TLS key exchange on this path depends on the user’s browser.
  sources:
    - url: https://raw.githubusercontent.com/rails/jquery-rails/v4.6.1/vendor/assets/javascripts/jquery_ujs.js
      title: rails/jquery-rails v4.6.1 jquery_ujs.js
      published: null
      accessed: 2026-12-29
      quote: |-
        // Submits "remote" forms and links with ajax
            handleRemote: function(element) {
    - url: https://raw.githubusercontent.com/rails/jquery-rails/v4.6.1/vendor/assets/javascripts/jquery_ujs.js
      title: rails/jquery-rails v4.6.1 jquery_ujs.js
      published: null
      accessed: 2026-12-29
      quote: return $.ajax(options);
    - url: https://raw.githubusercontent.com/rails/jquery-rails/v4.6.1/vendor/assets/javascripts/jquery3.js
      title: rails/jquery-rails v4.6.1 jquery3.js
      published: null
      accessed: 2026-12-29
      quote: return new window.XMLHttpRequest();
    - url: https://raw.githubusercontent.com/rails/jquery-rails/v4.6.1/README.md
      title: rails/jquery-rails v4.6.1 README.md
      published: null
      accessed: 2026-12-29
      quote: |-
        //= require jquery3
        //= require jquery_ujs
    - url: https://raw.githubusercontent.com/rails/jquery-rails/v4.6.1/lib/jquery/rails.rb
      title: rails/jquery-rails v4.6.1 rails.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        require 'jquery/assert_select' if ::Rails.env.test?
        require 'jquery/rails/engine'
    - url: https://raw.githubusercontent.com/rails/jquery-rails/v4.6.1/lib/jquery/assert_select.rb
      title: rails/jquery-rails v4.6.1 assert_select.rb
      published: null
      accessed: 2026-12-29
      quote: require 'rails/dom/testing/assertions/selector_assertions'
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: Server authentication on this path depends on the user’s browser.
  sources:
    - url: https://raw.githubusercontent.com/rails/jquery-rails/v4.6.1/vendor/assets/javascripts/jquery_ujs.js
      title: rails/jquery-rails v4.6.1 jquery_ujs.js
      published: null
      accessed: 2026-12-29
      quote: |-
        // Submits "remote" forms and links with ajax
            handleRemote: function(element) {
    - url: https://raw.githubusercontent.com/rails/jquery-rails/v4.6.1/vendor/assets/javascripts/jquery_ujs.js
      title: rails/jquery-rails v4.6.1 jquery_ujs.js
      published: null
      accessed: 2026-12-29
      quote: return $.ajax(options);
    - url: https://raw.githubusercontent.com/rails/jquery-rails/v4.6.1/vendor/assets/javascripts/jquery3.js
      title: rails/jquery-rails v4.6.1 jquery3.js
      published: null
      accessed: 2026-12-29
      quote: return new window.XMLHttpRequest();
    - url: https://raw.githubusercontent.com/rails/jquery-rails/v4.6.1/README.md
      title: rails/jquery-rails v4.6.1 README.md
      published: null
      accessed: 2026-12-29
      quote: |-
        //= require jquery3
        //= require jquery_ujs
    - url: https://raw.githubusercontent.com/rails/jquery-rails/v4.6.1/lib/jquery/rails.rb
      title: rails/jquery-rails v4.6.1 rails.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        require 'jquery/assert_select' if ::Rails.env.test?
        require 'jquery/rails/engine'
    - url: https://raw.githubusercontent.com/rails/jquery-rails/v4.6.1/lib/jquery/assert_select.rb
      title: rails/jquery-rails v4.6.1 assert_select.rb
      published: null
      accessed: 2026-12-29
      quote: require 'rails/dom/testing/assertions/selector_assertions'
summary: The gem packages assets. When a page loads jquery_ujs, remote forms and links use jQuery AJAX. The browser negotiates TLS for HTTPS requests.
last_verified: 2026-12-09
confidence: primary
upstream_url: https://github.com/rails/jquery-rails
dependencies:
  - target: rubygems/rails-dom-testing
    constraint: ">= 1, < 3"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/jquery-rails/versions/4.6.1.json
    basis: declared
    relationship: context
    scope: The test-only selector assertions load in the Rails test environment.
  - target: rubygems/railties
    constraint: ">= 4.2.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/jquery-rails/versions/4.6.1.json
    basis: declared
    relationship: context
    scope: The Rails engine integrates JavaScript assets. Requests from the included UJS code run in the browser.
  - target: rubygems/thor
    constraint: ">= 0.14, < 2.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/jquery-rails/versions/4.6.1.json
    basis: declared
---

The gem packages assets. When a page loads jquery_ujs, remote forms and links use jQuery AJAX. The browser negotiates TLS for HTTPS requests.
