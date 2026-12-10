---
schema_version: 3
description: RDoc produces HTML and command-line documentation for Ruby projects.
description_source: https://rubygems.org/api/v1/gems/rdoc.json
latest_known_version: 8.1.0
latest_known_version_source: https://rubygems.org/api/v1/gems/rdoc.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: not-applicable
  reason_code: no-network-no-public-key
  reason: Documentation generator; build-time tooling.
aliases: []
registry: rubygems/rdoc
id: rdoc
name: rdoc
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
  sources: []
signatures:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Documentation generator; build-time tooling.
last_verified: 2026-12-09
confidence: unverified
upstream_url: https://github.com/ruby/rdoc
dependencies:
  - target: rubygems/erb
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rdoc/versions/8.1.0.json
    basis: declared
  - target: rubygems/prism
    constraint: ">= 1.6.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rdoc/versions/8.1.0.json
    basis: declared
  - target: rubygems/rbs
    constraint: ">= 4.0.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rdoc/versions/8.1.0.json
    basis: declared
  - target: rubygems/tsort
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rdoc/versions/8.1.0.json
    basis: declared
---

Documentation generator; build-time tooling.
