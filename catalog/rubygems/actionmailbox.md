---
schema_version: 3
description: Receive and process incoming emails in Rails applications.
description_source: https://rubygems.org/api/v1/gems/actionmailbox.json
latest_known_version: 8.1.4.1
latest_known_version_source: https://rubygems.org/api/v1/gems/actionmailbox.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: Receives inbound email via HTTP ingress webhooks handled by Action Pack and stores mail through Active Storage.
aliases: []
registry: rubygems/actionmailbox
id: actionmailbox
name: actionmailbox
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
summary: Receives inbound email via HTTP ingress webhooks handled by Action Pack and stores mail through Active Storage.
last_verified: 2026-12-23
confidence: unverified
upstream_url: https://github.com/rails/rails/tree/v8.1.4.1/actionmailbox
dependencies:
  - target: rubygems/actionpack
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionmailbox/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activejob
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionmailbox/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activerecord
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionmailbox/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activestorage
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionmailbox/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activesupport
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionmailbox/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/mail
    constraint: ">= 2.8.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/actionmailbox/versions/8.1.4.1.json
    basis: declared
---

Receives inbound email via HTTP ingress webhooks handled by Action Pack and stores mail through Active Storage.

The [Action Mailbox 8.1.4.1 README](https://raw.githubusercontent.com/rails/rails/v8.1.4.1/actionmailbox/README.md), accessed 2026-12-23, describes “storage of the original email on cloud storage via Active Storage”. The storage service and client determine the TLS settings.
