---
schema_version: 2
id: "aws-sdk-core"
name: "aws-sdk-core"
kind: "package"
ecosystem: "rubygems"
vendor: "aws"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Net::HTTP and Ruby OpenSSL."
  sources:
    - url: "https://rubygems.org/api/v1/gems/aws-sdk-core.json"
      title: "RubyGems publisher metadata for aws-sdk-core"
      published: null
      accessed: "2026-12-03"
      quote: "Provides API clients for AWS. This gem is part of the official AWS SDK for Ruby."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Net::HTTP TLS and aws-sigv4 request signing."
  sources:
    - url: "https://rubygems.org/api/v1/gems/aws-sdk-core.json"
      title: "RubyGems publisher metadata for aws-sdk-core"
      published: null
      accessed: "2026-12-03"
      quote: "Provides API clients for AWS. This gem is part of the official AWS SDK for Ruby."
summary: "Check Net::HTTP and Ruby OpenSSL for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/aws-sdk-core.json
    title: RubyGems publisher metadata for aws-sdk-core
    published: null
    accessed: '2026-12-03'
    quote: Provides API clients for AWS. This gem is part of the official AWS SDK for Ruby.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/aws-sdk-core.json
    title: RubyGems publisher metadata for aws-sdk-core
    published: null
    accessed: '2026-12-03'
    quote: Provides API clients for AWS. This gem is part of the official AWS SDK for Ruby.
    id: signatures-1
scopes:
  - id: tls
    label: AWS Ruby SDK HTTPS
    operation: tls
    plane: data
    applies_when: Check Net::HTTP and Ruby OpenSSL for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Net::HTTP and Ruby OpenSSL.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check Net::HTTP and Ruby OpenSSL for the effective algorithms.
