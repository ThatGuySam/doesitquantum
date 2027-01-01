---
schema_version: 3
description: Official AWS Ruby gem for Amazon Simple Systems Manager (SSM) (Amazon SSM).
description_source: https://rubygems.org/api/v1/gems/aws-sdk-ssm.json
latest_known_version: 1.242.0
latest_known_version_source: https://rubygems.org/api/v1/gems/aws-sdk-ssm.json
latest_known_version_checked: 2027-01-01
status_changed: 2026-12-09
applicability:
  value: applicable
  reason_code: dependency
  reason: The manifest declares aws-sdk-core, a networking dependency that can perform requests when used.
aliases: []
registry: rubygems/aws-sdk-ssm
id: aws-sdk-ssm
name: aws-sdk-ssm
kind: package
ecosystem: rubygems
vendor: null
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: "AWS specifies system OpenSSL 3.5 or later for post-quantum TLS with the Ruby SDK. Check the installed library and service endpoint."
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: AWS specifies system OpenSSL 3.5 or later for post-quantum TLS with the Ruby SDK.
last_verified: 2027-01-01
confidence: unverified
statement_hosts:
  - docs.aws.amazon.com
statements:
  - url: https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html
    title: AWS SDK for Ruby post-quantum TLS prerequisites
    publisher: Amazon Web Services
    published: null
    accessed: 2027-01-01
    kind: documentation
    quote: "To use PQ TLS, use this SDK on an operating system distribution that has at least OpenSSL 3.5 installed."
upstream_url: https://github.com/aws/aws-sdk-ruby/tree/version-3/gems/aws-sdk-ssm
dependencies:
  - target: rubygems/aws-sdk-core
    constraint: ~> 3, >= 3.279.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk-ssm/versions/1.242.0.json
    basis: declared
  - target: rubygems/aws-sigv4
    constraint: ~> 1.5
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk-ssm/versions/1.242.0.json
    basis: declared
---

AWS specifies system OpenSSL 3.5 or later for post-quantum TLS with the Ruby SDK.

## Official statements

- [AWS SDK for Ruby post-quantum TLS prerequisites](<https://docs.aws.amazon.com/sdkref/latest/guide/pqtls-details.html>) · read 2027-01-01
