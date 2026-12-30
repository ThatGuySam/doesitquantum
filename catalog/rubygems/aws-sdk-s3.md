---
schema_version: 3
description: Official AWS Ruby gem for Amazon Simple Storage Service (Amazon S3).
description_source: https://rubygems.org/api/v1/gems/aws-sdk-s3.json
latest_known_version: 1.251.0
latest_known_version_source: https://rubygems.org/api/v1/gems/aws-sdk-s3.json
latest_known_version_checked: 2026-12-30
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/aws-sdk-s3
id: "aws-sdk-s3"
name: "aws-sdk-s3"
kind: "package"
ecosystem: "rubygems"
vendor: "aws"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from aws-sdk-core transport."
  sources:
    - url: "https://rubygems.org/api/v1/gems/aws-sdk-s3.json"
      title: "RubyGems publisher metadata for aws-sdk-s3"
      published: null
      accessed: "2026-12-25"
      quote: "Official AWS Ruby gem for Amazon Simple Storage Service (Amazon S3). This gem is part of the AWS SDK for Ruby."
    - url: "https://rubygems.org/api/v2/rubygems/aws-sdk-s3/versions/1.250.0.json"
      title: "RubyGems release metadata for aws-sdk-s3"
      published: null
      accessed: "2026-12-25"
      quote: "\"version\":\"1.250.0\""
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from AWS SDK request signing and TLS."
  sources:
    - url: "https://rubygems.org/api/v1/gems/aws-sdk-s3.json"
      title: "RubyGems publisher metadata for aws-sdk-s3"
      published: null
      accessed: "2026-12-25"
      quote: "Official AWS Ruby gem for Amazon Simple Storage Service (Amazon S3). This gem is part of the AWS SDK for Ruby."
summary: "The AWS S3 gem depends on aws-sdk-core for API transport. HTTPS negotiation and AWS request signing use separate settings."
last_verified: "2026-12-25"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/aws-sdk-s3.json
    title: RubyGems publisher metadata for aws-sdk-s3
    published: null
    accessed: '2026-12-25'
    quote: Official AWS Ruby gem for Amazon Simple Storage Service (Amazon S3). This gem is part of the AWS SDK for Ruby.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/aws-sdk-s3.json
    title: RubyGems publisher metadata for aws-sdk-s3
    published: null
    accessed: '2026-12-25'
    quote: Official AWS Ruby gem for Amazon Simple Storage Service (Amazon S3). This gem is part of the AWS SDK for Ruby.
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/aws-sdk-s3/versions/1.250.0.json
    title: aws-sdk-s3 1.250.0 registry dependency declaration
    quote: '{"name":"aws-sdk-core","requirements":"~> 3, >= 3.278.0"}'
    published: null
    accessed: '2026-12-25'
scopes:
  - id: tls
    label: AWS S3 Ruby SDK HTTPS
    operation: tls
    plane: data
    applies_when: The Ruby S3 client sends an API request over HTTPS.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from aws-sdk-core transport.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: aws-sdk-core
        target: rubygems/aws-sdk-core
        version_constraint: ~> 3, >= 3.278.0
        applies_when: The client uses the HTTPS transport supplied by aws-sdk-core.
        feature: Shared AWS API HTTPS transport
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 1.250.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: rubygems/aws-sdk-core
    constraint: ~> 3, >= 3.278.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk-s3/versions/1.250.0.json
    basis: declared
  - target: rubygems/aws-sdk-kms
    constraint: ~> 1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk-s3/versions/1.250.0.json
    basis: declared
  - target: rubygems/aws-sigv4
    constraint: ~> 1.5
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk-s3/versions/1.250.0.json
    basis: declared
---

The AWS S3 gem depends on aws-sdk-core for API transport. HTTPS negotiation and AWS request signing use separate settings.
