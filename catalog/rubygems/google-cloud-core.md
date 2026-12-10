---
schema_version: 3
description: google-cloud-core is the internal shared library for google-cloud-ruby.
description_source: https://rubygems.org/api/v1/gems/google-cloud-core.json
latest_known_version: 1.9.1
latest_known_version_source: https://rubygems.org/api/v1/gems/google-cloud-core.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The package can discover the cloud environment through a dependency that queries the metadata service.
aliases: []
registry: rubygems/google-cloud-core
id: google-cloud-core
name: google-cloud-core (Ruby)
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: The package can discover the cloud environment through a dependency that queries the metadata service.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/googlecloudplatform/google-cloud-ruby
dependencies:
  - target: rubygems/google-cloud-env
    constraint: ">= 1.0, < 3.a"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/google-cloud-core/versions/1.9.1.json
    basis: declared
  - target: rubygems/google-cloud-errors
    constraint: ~> 1.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/google-cloud-core/versions/1.9.1.json
    basis: declared
---

The package can discover the cloud environment through a dependency that queries the metadata service.
