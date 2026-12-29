---
schema_version: 3
description: Action Pack routes web requests to Rails controllers and helps them generate responses.
description_source: https://raw.githubusercontent.com/rails/rails/v8.1.4.1/actionpack/README.rdoc
latest_known_version: 8.1.4.1
latest_known_version_source: https://rubygems.org/api/v1/gems/actionpack.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: rubygems/actionpack
dependencies:
  - target: rubygems/actionview
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionpack/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activesupport
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionpack/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/nokogiri
    constraint: ">= 1.8.5"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionpack/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/rack
    constraint: ">= 2.2.4"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionpack/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/rack-session
    constraint: ">= 1.0.1"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionpack/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/rack-test
    constraint: ">= 0.6.3"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionpack/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/rails-dom-testing
    constraint: ~> 2.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionpack/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/rails-html-sanitizer
    constraint: ~> 1.6
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionpack/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/useragent
    constraint: ~> 0.16
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionpack/versions/8.1.4.1.json
    basis: declared
id: "actionpack"
name: "actionpack"
kind: "package"
ecosystem: "rubygems"
vendor: "rails"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/actionpack.json"
      title: "RubyGems publisher metadata for actionpack"
      published: null
      accessed: "2026-12-03"
      quote: "Web apps on Rails. Simple, battle-tested conventions for building and testing MVC web applications. Works with any Rack-compatible server."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/actionpack.json"
      title: "RubyGems publisher metadata for actionpack"
      published: null
      accessed: "2026-12-03"
      quote: "Web apps on Rails. Simple, battle-tested conventions for building and testing MVC web applications. Works with any Rack-compatible server."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-23"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

For signed cookies, Action Pack creates a verifier with a shared secret `@verifier = ActiveSupport::MessageVerifier.new(secret, digest: signed_cookie_digest, serializer: SERIALIZER)` ([Action Pack 8.1.4.1 cookie middleware](https://raw.githubusercontent.com/rails/rails/v8.1.4.1/actionpack/lib/action_dispatch/middleware/cookies.rb), accessed 2026-12-23). The [Rails verifier](https://raw.githubusercontent.com/rails/rails/v8.1.4.1/activesupport/lib/active_support/message_verifier.rb) computes `OpenSSL::HMAC.hexdigest(@digest, @secret, data)`.
