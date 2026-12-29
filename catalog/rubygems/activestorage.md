---
schema_version: 3
description: Attach cloud and local files in Rails applications.
description_source: https://rubygems.org/api/v1/gems/activestorage.json
latest_known_version: 8.1.4.1
latest_known_version_source: https://rubygems.org/api/v1/gems/activestorage.json
latest_known_version_checked: 2026-12-25
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/activestorage
id: "activestorage"
name: "activestorage"
kind: "package"
ecosystem: "rubygems"
vendor: "rails"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The S3 service passes its options to Aws::S3::Resource. Check the storage client used for the upload."
  sources:
    - url: "https://rubygems.org/api/v1/gems/activestorage.json"
      title: "RubyGems publisher metadata for activestorage"
      published: null
      accessed: "2026-12-03"
      quote: "Attach cloud and local files in Rails applications."
    - url: "https://raw.githubusercontent.com/rails/rails/v8.1.4.1/activestorage/lib/active_storage/service/s3_service.rb"
      title: "Rails 8.1.4.1 S3 service"
      published: null
      accessed: "2026-12-25"
      quote: "@client = Aws::S3::Resource.new(**options)"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from configured cloud storage client."
  sources:
    - url: "https://rubygems.org/api/v1/gems/activestorage.json"
      title: "RubyGems publisher metadata for activestorage"
      published: null
      accessed: "2026-12-03"
      quote: "Attach cloud and local files in Rails applications."
summary: "Active Storage passes S3 options to the AWS client. The configured storage service and transport determine TLS negotiation for cloud transfers."
last_verified: "2026-12-25"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/activestorage.json
    title: RubyGems publisher metadata for activestorage
    published: null
    accessed: '2026-12-03'
    quote: Attach cloud and local files in Rails applications.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/activestorage.json
    title: RubyGems publisher metadata for activestorage
    published: null
    accessed: '2026-12-03'
    quote: Attach cloud and local files in Rails applications.
    id: signatures-1
  - id: implementation
    url: https://raw.githubusercontent.com/rails/rails/v8.1.4.1/activestorage/lib/active_storage/service/s3_service.rb
    title: Rails 8.1.4.1 S3 service
    published: null
    accessed: '2026-12-25'
    quote: "@client = Aws::S3::Resource.new(**options)"
scopes:
  - id: tls
    label: Configured cloud storage transport
    operation: tls
    plane: data
    applies_when: Active Storage transfers a file over HTTPS using a configured cloud storage client.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - implementation
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: The S3 service passes its options to Aws::S3::Resource. Check the storage client used for the upload.
        source_refs:
          - implementation
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: rubygems/actionpack
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/activestorage/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activejob
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/activestorage/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activerecord
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/activestorage/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/activesupport
    constraint: = 8.1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/activestorage/versions/8.1.4.1.json
    basis: declared
  - target: rubygems/marcel
    constraint: ~> 1.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/activestorage/versions/8.1.4.1.json
    basis: declared
---

Active Storage passes S3 options to the AWS client. The configured storage service and transport determine TLS negotiation for cloud transfers.
