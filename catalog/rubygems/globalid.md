---
schema_version: 3
description: URIs for your models makes it easy to pass references around.
description_source: https://rubygems.org/api/v1/gems/globalid.json
latest_known_version: 1.5.0
latest_known_version_source: https://rubygems.org/api/v1/gems/globalid.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-04
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The available metadata leaves runtime network or public-key use unresolved.
aliases: []
registry: rubygems/globalid
dependencies:
  - target: rubygems/activesupport
    constraint: ">= 6.1"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/globalid/versions/1.5.0.json
    basis: declared
id: "globalid"
name: "globalid"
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
    - url: "https://rubygems.org/api/v1/gems/globalid.json"
      title: "RubyGems publisher metadata for globalid"
      published: null
      accessed: "2026-12-03"
      quote: "URIs for your models makes it easy to pass references around."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/globalid.json"
      title: "RubyGems publisher metadata for globalid"
      published: null
      accessed: "2026-12-03"
      quote: "URIs for your models makes it easy to pass references around."
summary: "No public-key cryptography in the package’s documented role."
last_verified: "2026-12-23"
confidence: "primary"
---

No public-key cryptography in the package’s documented role.

SignedGlobalID calls its configured verifier to generate the signed value `@sgid ||= @verifier.generate(@uri.to_s, purpose: purpose, expires_at: expires_at)` ([GlobalID 1.5.0 SignedGlobalID](https://raw.githubusercontent.com/rails/globalid/v1.5.0/lib/global_id/signed_global_id.rb), accessed 2026-12-23).
