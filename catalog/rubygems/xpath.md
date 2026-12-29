---
schema_version: 3
description: XPath is a Ruby DSL for generating XPath expressions.
description_source: https://rubygems.org/api/v1/gems/xpath.json
latest_known_version: 3.2.0
latest_known_version_source: https://rubygems.org/api/v1/gems/xpath.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Ruby DSL generating XPath expressions.
aliases: []
registry: rubygems/xpath
id: xpath
name: xpath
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
    - url: https://raw.githubusercontent.com/teamcapybara/xpath/3.2.0/lib/xpath/renderer.rb
      title: teamcapybara/xpath 3.2.0 renderer.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        def css(current, selector)
              paths = Nokogiri::CSS.xpath_for(selector).map do |xpath_selector|
                "#{current}#{xpath_selector}"
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://raw.githubusercontent.com/teamcapybara/xpath/3.2.0/lib/xpath/renderer.rb
      title: teamcapybara/xpath 3.2.0 renderer.rb
      published: null
      accessed: 2026-12-29
      quote: |-
        def css(current, selector)
              paths = Nokogiri::CSS.xpath_for(selector).map do |xpath_selector|
                "#{current}#{xpath_selector}"
summary: XPath converts CSS selectors into XPath expressions with Nokogiri. A Nokogiri source build is a separate installation step.
last_verified: 2026-12-09
confidence: primary
upstream_url: https://github.com/teamcapybara/xpath
dependencies:
  - target: rubygems/nokogiri
    constraint: ~> 1.8
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/xpath/versions/3.2.0.json
    basis: declared
    relationship: context
    scope: The selector renderer calls Nokogiri::CSS.xpath_for to generate XPath expressions locally.
---

XPath converts CSS selectors into XPath expressions with Nokogiri. A Nokogiri source build is a separate installation step.
