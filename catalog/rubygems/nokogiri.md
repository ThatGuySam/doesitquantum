---
schema_version: 3
description: Nokogiri parses and manipulates XML and HTML in Ruby.
description_source: https://rubygems.org/api/v1/gems/nokogiri.json
latest_known_version: 1.20.0
latest_known_version_source: https://rubygems.org/api/v1/gems/nokogiri.json
latest_known_version_checked: 2026-12-27
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: dependency
  reason: A Nokogiri source build can fetch libxml2 and libxslt through MiniPortile when source archives are missing.
  phase: build
aliases: []
registry: rubygems/nokogiri
dependencies:
  - target: rubygems/mini_portile2
    constraint: ~> 2.8.2
    usage: runtime
    source: https://raw.githubusercontent.com/sparklemotion/nokogiri/v1.20.0/ext/nokogiri/extconf.rb
    basis: declared
    phase: build
  - target: rubygems/mini_portile2
    constraint: ~> 2.8.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/nokogiri/versions/1.20.0.json
    basis: declared
  - target: rubygems/racc
    constraint: ~> 1.4
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/nokogiri/versions/1.20.0.json
    basis: declared
id: "nokogiri"
name: "nokogiri"
kind: "package"
ecosystem: "rubygems"
vendor: "sparklemotion"
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: This refers to the packaged-library recipe when the archive is absent. Precompiled native gems, system libraries and local archives use different paths.
  sources:
    - url: https://raw.githubusercontent.com/sparklemotion/nokogiri/v1.20.0/ext/nokogiri/extconf.rb
      title: nokogiri 1.20.0 network behavior
      accessed: 2026-12-27
      published: null
      quote: chdir_for_build { recipe.cook }
    - url: https://rubygems.org/api/v2/rubygems/nokogiri/versions/1.20.0.json
      title: Nokogiri 1.20.0 on RubyGems
      published: null
      accessed: 2026-12-27
      quote: "\"version\":\"1.20.0\""
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: Public-key authentication for this path has not been assessed.
  sources: []
summary: A Nokogiri source build can fetch libxml2 and libxslt through MiniPortile when source archives are missing.
last_verified: 2026-12-27
confidence: "primary"
---

A Nokogiri source build can fetch libxml2 and libxslt through MiniPortile when source archives are missing.

This refers to the packaged-library recipe when the archive is absent. Precompiled native gems, system libraries and local archives use different paths.
