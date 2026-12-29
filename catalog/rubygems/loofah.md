---
schema_version: 3
description: Loofah parses, transforms, and sanitizes HTML and XML in Ruby.
description_source: https://rubygems.org/api/v1/gems/loofah.json
latest_known_version: 2.25.3
latest_known_version_source: https://rubygems.org/api/v1/gems/loofah.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The documented operation does not open network connections or use public keys.
aliases: []
registry: rubygems/loofah
dependencies:
  - target: rubygems/crass
    constraint: ~> 1.0.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/loofah/versions/2.25.3.json
    basis: declared
  - target: rubygems/nokogiri
    constraint: ">= 1.19.5"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/loofah/versions/2.25.3.json
    basis: declared
    relationship: context
    scope: The HTML fragment parser operates on supplied markup. The source-build recipe runs when building Nokogiri.
id: "loofah"
name: "loofah"
kind: "package"
ecosystem: "rubygems"
vendor: "flavorjones"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://rubygems.org/api/v1/gems/loofah.json
      title: RubyGems publisher metadata for loofah
      published: null
      accessed: 2026-12-03
      quote: Loofah is a general library for manipulating and transforming HTML/XML documents and fragments, built on top of Nokogiri. Loofah also includes some
    - url: https://raw.githubusercontent.com/flavorjones/loofah/v2.25.3/lib/loofah.rb
      title: flavorjones/loofah v2.25.3 loofah.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        # This method accepts the same parameters as Nokogiri::HTML4::DocumentFragment.parse
            def html4_fragment(*args, &block)
              Loofah::HTML4::DocumentFragment.parse(*args, &block)
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://rubygems.org/api/v1/gems/loofah.json
      title: RubyGems publisher metadata for loofah
      published: null
      accessed: 2026-12-03
      quote: Loofah is a general library for manipulating and transforming HTML/XML documents and fragments, built on top of Nokogiri. Loofah also includes some
    - url: https://raw.githubusercontent.com/flavorjones/loofah/v2.25.3/lib/loofah.rb
      title: flavorjones/loofah v2.25.3 loofah.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        # This method accepts the same parameters as Nokogiri::HTML4::DocumentFragment.parse
            def html4_fragment(*args, &block)
              Loofah::HTML4::DocumentFragment.parse(*args, &block)
summary: Loofah parses and sanitizes supplied markup through Nokogiri. Downloads for a Nokogiri source build are a separate installation step.
last_verified: "2026-12-03"
confidence: "primary"
---

Loofah parses and sanitizes supplied markup through Nokogiri. Downloads for a Nokogiri source build are a separate installation step.
