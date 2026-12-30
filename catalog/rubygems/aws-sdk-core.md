---
schema_version: 3
description: Provides API clients for AWS.
description_source: https://rubygems.org/api/v1/gems/aws-sdk-core.json
latest_known_version: 3.278.2
latest_known_version_source: https://rubygems.org/api/v1/gems/aws-sdk-core.json
latest_known_version_checked: 2026-12-29
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/aws-sdk-core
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
  note: "Inherits from Net::HTTP and Ruby OpenSSL. AWS documents OpenSSL 3.5 or later for the Ruby SDK’s post-quantum TLS path."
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
summary: "The AWS SDK for Ruby uses Net::HTTP for API requests. The Ruby OpenSSL configuration governs HTTPS, and aws-sigv4 handles request signing."
last_verified: "2026-12-06"
confidence: "primary"
statement_hosts:
  - "docs.aws.amazon.com"
statements:
  - url: "https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html#pq-tls-ruby"
    title: "AWS SDK for Ruby hybrid post-quantum TLS guidance"
    published: null
    accessed: "2026-12-06"
    quote: "To use PQ TLS, use this SDK on an operating system distribution that has at least OpenSSL 3.5 installed."
    publisher: "Amazon Web Services"
    kind: "documentation"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/aws-sdk-core.json
    title: RubyGems publisher metadata for aws-sdk-core
    published: null
    accessed: 2026-12-03
    quote: Provides API clients for AWS. This gem is part of the official AWS SDK for Ruby.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/aws-sdk-core.json
    title: RubyGems publisher metadata for aws-sdk-core
    published: null
    accessed: 2026-12-03
    quote: Provides API clients for AWS. This gem is part of the official AWS SDK for Ruby.
    id: signatures-1
  - id: trace-provider-3
    url: https://raw.githubusercontent.com/aws/aws-sdk-ruby/version-3/gems/aws-sdk-core/lib/seahorse/client/net_http/connection_pool.rb
    title: AWS SDK for Ruby HTTP transport
    published: null
    accessed: 2026-12-10
    quote: Net::HTTP.new
scopes:
  - id: tls
    label: AWS Ruby SDK HTTPS
    operation: tls
    plane: data
    applies_when: The Ruby SDK sends an AWS service request over HTTPS.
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
        note: Inherits from Net::HTTP and Ruby OpenSSL. AWS documents OpenSSL 3.5 or later for the Ruby SDK’s post-quantum TLS path.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: trace-2
    label: AWS SDK for Ruby HTTP transport
    operation: tls
    plane: data
    applies_when: Requests using the SDK default Net::HTTP connection pool and an HTTPS endpoint.
    roles:
      - client
    role_coverage: partial
    role_source_refs:
      - trace-provider-3
    claims: []
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: supplier-1
        role: client
        capability: key_exchange
        group: transport
        target: rubygems/net-http
        version_constraint: Provider used by the cited implementation
        applies_when: Requests using the SDK default Net::HTTP connection pool and an HTTPS endpoint.
        feature: AWS SDK for Ruby HTTP transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
      - id: supplier-2
        role: client
        capability: signatures
        group: transport
        target: rubygems/net-http
        version_constraint: Provider used by the cited implementation
        applies_when: Requests using the SDK default Net::HTTP connection pool and an HTTPS endpoint.
        feature: AWS SDK for Ruby HTTP transport
        source_refs:
          - trace-provider-3
        selection: selected
        evaluation:
          status: unresolved
          note: The effective algorithm depends on the installed provider, its settings and the configured operation.
dependencies:
  - target: rubygems/aws-eventstream
    constraint: ~> 1, >= 1.4.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk-core/versions/3.278.2.json
    basis: declared
  - target: rubygems/aws-partitions
    constraint: ~> 1, >= 1.992.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk-core/versions/3.278.2.json
    basis: declared
  - target: rubygems/aws-sigv4
    constraint: ~> 1.9
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk-core/versions/3.278.2.json
    basis: declared
  - target: rubygems/base64
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk-core/versions/3.278.2.json
    basis: declared
  - target: rubygems/bigdecimal
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk-core/versions/3.278.2.json
    basis: declared
  - target: rubygems/jmespath
    constraint: ~> 1, >= 1.6.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk-core/versions/3.278.2.json
    basis: declared
  - target: rubygems/logger
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk-core/versions/3.278.2.json
    basis: declared
  - target: rubygems/rexml
    constraint: ~> 3.4, >= 3.4.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk-core/versions/3.278.2.json
    basis: declared
---

The AWS SDK for Ruby uses Net::HTTP for API requests. The Ruby OpenSSL configuration governs HTTPS, and aws-sigv4 handles request signing.

## Official statements

- [AWS SDK for Ruby hybrid post-quantum TLS guidance](<https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html#pq-tls-ruby>) · read 2026-12-06
