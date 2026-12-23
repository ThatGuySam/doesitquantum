---
schema_version: 3
description: Edit and display rich text in Rails applications.
description_source: https://rubygems.org/api/v1/gems/actiontext.json
latest_known_version: 8.1.4.1
latest_known_version_source: https://rubygems.org/api/v1/gems/actiontext.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Rich-text Rails component whose attachments go through Active Storage, which uploads to cloud storage services.
aliases: []
registry: rubygems/actiontext
id: actiontext
name: actiontext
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
summary: Rich-text Rails component whose attachments go through Active Storage, which uploads to cloud storage services.
last_verified: 2026-12-23
confidence: unverified
upstream_url: https://github.com/rails/rails/tree/v8.1.4.1/actiontext
dependencies:
  - target: rubygems/action_text-trix
    constraint: ~> 2.1.15
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actiontext/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/actionpack
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actiontext/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activerecord
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actiontext/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activestorage
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actiontext/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activesupport
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actiontext/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/globalid
    constraint: ">= 0.6.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actiontext/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/nokogiri
    constraint: ">= 1.8.5"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actiontext/versions/8.1.4.1.json
    basis: declared
---

Rich-text Rails component whose attachments go through Active Storage, which uploads to cloud storage services.

The [Action Text 8.1.4.1 README](https://raw.githubusercontent.com/rails/rails/v8.1.4.1/actiontext/README.md), accessed 2026-12-23, says “Any embedded images (or other attachments) are automatically stored using Active Storage”. The storage service and client determine the TLS settings.
