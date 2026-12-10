---
schema_version: 3
description: Protect against typical web attacks, works with all Rack apps, including Rails.
description_source: https://rubygems.org/api/v1/gems/rack-protection.json
latest_known_version: 4.2.2
latest_known_version_source: https://rubygems.org/api/v1/gems/rack-protection.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: rubygems/rack-protection
dependencies:
  - target: rubygems/base64
    constraint: ">= 0.1.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rack-protection/versions/4.2.2.json
    basis: declared
  - target: rubygems/logger
    constraint: ">= 1.6.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rack-protection/versions/4.2.2.json
    basis: declared
  - target: rubygems/rack
    constraint: ">= 3.0.0, < 4"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rack-protection/versions/4.2.2.json
    basis: declared
id: "rack-protection"
name: "rack-protection"
kind: "package"
ecosystem: "rubygems"
vendor: "sinatra"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/rack-protection.json"
      title: "RubyGems publisher metadata for rack-protection"
      published: null
      accessed: "2026-12-03"
      quote: "Protect against typical web attacks, works with all Rack apps, including Rails"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/rack-protection.json"
      title: "RubyGems publisher metadata for rack-protection"
      published: null
      accessed: "2026-12-03"
      quote: "Protect against typical web attacks, works with all Rack apps, including Rails"
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-03"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.
