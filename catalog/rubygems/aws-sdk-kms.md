---
schema_version: 3
description: Official AWS Ruby gem for AWS Key Management Service (KMS).
description_source: https://rubygems.org/api/v1/gems/aws-sdk-kms.json
latest_known_version: 1.149.0
latest_known_version_source: https://rubygems.org/api/v1/gems/aws-sdk-kms.json
latest_known_version_checked: 2026-12-25
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: rubygems/aws-sdk-kms
id: "aws-sdk-kms"
name: "aws-sdk-kms"
kind: "package"
ecosystem: "rubygems"
vendor: "aws"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from aws-sdk-core transport and remote AWS KMS operations."
  sources:
    - url: "https://rubygems.org/api/v1/gems/aws-sdk-kms.json"
      title: "RubyGems publisher metadata for aws-sdk-kms"
      published: null
      accessed: "2026-12-03"
      quote: "Official AWS Ruby gem for AWS Key Management Service (KMS). This gem is part of the AWS SDK for Ruby."
    - url: "https://raw.githubusercontent.com/aws/aws-sdk-ruby/version-3/gems/aws-sdk-kms/CHANGELOG.md"
      title: "AWS SDK for Ruby KMS changelog for 1.136.0"
      published: null
      accessed: "2026-12-09"
      quote: "This release adds support for ML-KEM (Module-Lattice-Based Key-Encapsulation Mechanism) keys in AWS KMS."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "KMS supports ML-DSA key pairs for signing. Version 1.149.0 adds ML-DSA data key pairs to GenerateDataKeyPair and GenerateDataKeyPairWithoutPlaintext. The SDK’s HTTPS connection and request signing are separate operations."
  sources:
    - url: "https://rubygems.org/api/v1/gems/aws-sdk-kms.json"
      title: "RubyGems publisher metadata for aws-sdk-kms"
      published: null
      accessed: "2026-12-03"
      quote: "Official AWS Ruby gem for AWS Key Management Service (KMS). This gem is part of the AWS SDK for Ruby."
    - url: "https://raw.githubusercontent.com/aws/aws-sdk-ruby/version-3/gems/aws-sdk-kms/CHANGELOG.md"
      title: "AWS SDK for Ruby KMS changelog for 1.105.0"
      published: null
      accessed: "2026-12-17"
      quote: "AWS KMS announces the support of ML-DSA key pairs that creates post-quantum safe digital signatures."
    - url: "https://raw.githubusercontent.com/aws/aws-sdk-ruby/version-3/gems/aws-sdk-kms/CHANGELOG.md"
      title: "AWS SDK for Ruby KMS 1.149.0 data key pairs"
      published: null
      accessed: "2026-12-25"
      quote: "This release adds support for ML-DSA (Module-Lattice-Based Digital Signature Algorithm) data key pairs with the GenerateDataKeyPair and GenerateDataKeyPairWithoutPlaintext APIs in AWS KMS."
summary: "The Ruby AWS KMS client supports ML-DSA key operations. The SDK’s HTTPS connection and AWS request signature use separate settings."
last_verified: "2026-12-25"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://rubygems.org/api/v1/gems/aws-sdk-kms.json
    title: RubyGems publisher metadata for aws-sdk-kms
    published: null
    accessed: '2026-12-03'
    quote: Official AWS Ruby gem for AWS Key Management Service (KMS). This gem is part of the AWS SDK for Ruby.
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/aws-sdk-kms.json
    title: RubyGems publisher metadata for aws-sdk-kms
    published: null
    accessed: '2026-12-03'
    quote: Official AWS Ruby gem for AWS Key Management Service (KMS). This gem is part of the AWS SDK for Ruby.
    id: signatures-1
  - id: registry-1
    url: https://rubygems.org/api/v2/rubygems/aws-sdk-kms/versions/1.149.0.json
    title: aws-sdk-kms 1.149.0 registry dependency declaration
    quote: '{"name":"aws-sdk-core","requirements":"~> 3, >= 3.278.0"}'
    published: null
    accessed: '2026-12-25'
scopes:
  - id: tls
    label: AWS KMS Ruby SDK HTTPS
    operation: tls
    plane: data
    applies_when: The Ruby client sends an AWS KMS request over HTTPS.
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
        note: Inherits from aws-sdk-core transport and remote AWS KMS operations.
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
        applies_when: The KMS client uses aws-sdk-core to transport the API request.
        feature: Shared AWS API HTTPS transport
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 1.149.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: rubygems/aws-sdk-core
    constraint: ~> 3, >= 3.278.0
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk-kms/versions/1.149.0.json
    basis: declared
  - target: rubygems/aws-sigv4
    constraint: ~> 1.5
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sdk-kms/versions/1.149.0.json
    basis: declared
---

The Ruby AWS KMS client supports ML-DSA key operations. The SDK’s HTTPS connection and AWS request signature use separate settings.

Version 1.136.0 added API support for ML-KEM keys in AWS KMS. Encapsulation and decapsulation use AWS KMS operations. The HTTPS transport has a separate key exchange.
