---
schema_version: 3
description: HTML sanitization for Rails applications.
description_source: https://rubygems.org/api/v1/gems/rails-html-sanitizer.json
latest_known_version: 1.7.2
latest_known_version_source: https://rubygems.org/api/v1/gems/rails-html-sanitizer.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented operation does not open network connections or use public keys.
aliases: []
registry: rubygems/rails-html-sanitizer
dependencies:
  - target: rubygems/loofah
    constraint: ~> 2.25, >= 2.25.3
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rails-html-sanitizer/versions/1.7.2.json
    basis: declared
  - target: rubygems/nokogiri
    constraint: ">= 1.15.7, != 1.16.0, != 1.16.0.rc1, != 1.16.1, != 1.16.2, != 1.16.3, != 1.16.4, != 1.16.5, != 1.16.6, != 1.16.7"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rails-html-sanitizer/versions/1.7.2.json
    basis: declared
    relationship: context
    scope: The sanitizer uses Nokogiri through Loofah for HTML parsing. It does not invoke Nokogiri’s source-build recipe.
id: "rails-html-sanitizer"
name: "rails-html-sanitizer"
kind: "package"
ecosystem: "rubygems"
vendor: "rails"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://rubygems.org/api/v1/gems/rails-html-sanitizer.json
      title: RubyGems publisher metadata for rails-html-sanitizer
      published: null
      accessed: 2026-12-03
      quote: HTML sanitization for Rails applications
    - url: https://raw.githubusercontent.com/rails/rails-html-sanitizer/v1.7.2/lib/rails/html/sanitizer.rb
      title: rails/rails-html-sanitizer v1.7.2 sanitizer.rb
      published: null
      accessed: 2026-12-29
      quote: Loofah.html4_fragment(html)
    - url: https://raw.githubusercontent.com/rails/rails-html-sanitizer/v1.7.2/lib/rails/html/sanitizer.rb
      title: rails/rails-html-sanitizer v1.7.2 sanitizer.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        # We can't make any guarantees about whitespace being kept or stripped.  Loofah uses Nokogiri,
            # which wraps either a C or Java parser for the respective Ruby implementation.  Those two
            # parsers determine how whitespace is ultimately handled.
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://rubygems.org/api/v1/gems/rails-html-sanitizer.json
      title: RubyGems publisher metadata for rails-html-sanitizer
      published: null
      accessed: 2026-12-03
      quote: HTML sanitization for Rails applications
    - url: https://raw.githubusercontent.com/rails/rails-html-sanitizer/v1.7.2/lib/rails/html/sanitizer.rb
      title: rails/rails-html-sanitizer v1.7.2 sanitizer.rb
      published: null
      accessed: 2026-12-29
      quote: Loofah.html4_fragment(html)
    - url: https://raw.githubusercontent.com/rails/rails-html-sanitizer/v1.7.2/lib/rails/html/sanitizer.rb
      title: rails/rails-html-sanitizer v1.7.2 sanitizer.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        # We can't make any guarantees about whitespace being kept or stripped.  Loofah uses Nokogiri,
            # which wraps either a C or Java parser for the respective Ruby implementation.  Those two
            # parsers determine how whitespace is ultimately handled.
summary: The sanitizer parses supplied HTML fragments through Loofah and Nokogiri. Nokogiri’s source-build downloads belong to its installation.
last_verified: "2026-12-03"
confidence: "primary"
---

The sanitizer parses supplied HTML fragments through Loofah and Nokogiri. Nokogiri’s source-build downloads belong to its installation.
