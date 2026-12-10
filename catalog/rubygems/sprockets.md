---
schema_version: 3
description: Sprockets is a Rack-based asset packaging system that concatenates and serves JavaScript, CoffeeScript, CSS, Sass.
description_source: https://rubygems.org/api/v1/gems/sprockets.json
latest_known_version: 4.4.1
latest_known_version_source: https://rubygems.org/api/v1/gems/sprockets.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: rubygems/sprockets
dependencies:
  - target: rubygems/concurrent-ruby
    constraint: ~> 1.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sprockets/versions/4.4.1.json
    basis: declared
  - target: rubygems/logger
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sprockets/versions/4.4.1.json
    basis: declared
  - target: rubygems/rack
    constraint: ">= 2.2.4, < 4"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/sprockets/versions/4.4.1.json
    basis: declared
id: "sprockets"
name: "sprockets"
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
    - url: "https://rubygems.org/api/v1/gems/sprockets.json"
      title: "RubyGems publisher metadata for sprockets"
      published: null
      accessed: "2026-12-03"
      quote: "Sprockets is a Rack-based asset packaging system that concatenates and serves JavaScript, CoffeeScript, CSS, Sass, and SCSS."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/sprockets.json"
      title: "RubyGems publisher metadata for sprockets"
      published: null
      accessed: "2026-12-03"
      quote: "Sprockets is a Rack-based asset packaging system that concatenates and serves JavaScript, CoffeeScript, CSS, Sass, and SCSS."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
