---
schema_version: 3
description: Pry is an interactive Ruby console for inspecting running code.
description_source: https://rubygems.org/api/v1/gems/pry.json
latest_known_version: 0.16.1
latest_known_version_source: https://rubygems.org/api/v1/gems/pry.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: The gem provides an interactive console for inspecting local Ruby code.
aliases: []
registry: rubygems/pry
dependencies:
  - target: rubygems/coderay
    constraint: ~> 1.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/pry/versions/0.16.1.json
    basis: declared
  - target: rubygems/method_source
    constraint: ~> 1.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/pry/versions/0.16.1.json
    basis: declared
  - target: rubygems/reline
    constraint: ">= 0.6.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/pry/versions/0.16.1.json
    basis: declared
id: "pry"
name: "pry"
kind: "package"
ecosystem: "rubygems"
vendor: "pry"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://rubygems.org/api/v1/gems/pry.json
      title: RubyGems publisher metadata for pry
      published: null
      accessed: 2026-12-03
      quote: Pry is a runtime developer console and IRB alternative with powerful introspection capabilities. Pry aims to be more than an IRB replacement.
    - url: https://rubygems.org/api/v2/rubygems/pry/versions/0.16.1.json
      title: RubyGems publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Pry is a runtime developer console and IRB alternative with powerful
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://rubygems.org/api/v1/gems/pry.json
      title: RubyGems publisher metadata for pry
      published: null
      accessed: 2026-12-03
      quote: Pry is a runtime developer console and IRB alternative with powerful introspection capabilities. Pry aims to be more than an IRB replacement.
    - url: https://rubygems.org/api/v2/rubygems/pry/versions/0.16.1.json
      title: RubyGems publisher metadata
      published: null
      accessed: 2026-12-10
      quote: Pry is a runtime developer console and IRB alternative with powerful
summary: "No public-key cryptography in the package’s documented role."
last_verified: 2026-12-10
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
