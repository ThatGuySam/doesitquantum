---
schema_version: 3
description: Amazon Web Services Signature Version 4 signing library.
description_source: https://rubygems.org/api/v1/gems/aws-sigv4.json
latest_known_version: 1.12.1
latest_known_version_source: https://rubygems.org/api/v1/gems/aws-sigv4.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/aws-sigv4
dependencies:
  - target: rubygems/aws-eventstream
    constraint: ~> 1, >= 1.0.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/aws-sigv4/versions/1.12.1.json
    basis: declared
id: "aws-sigv4"
name: "aws-sigv4"
kind: "package"
ecosystem: "rubygems"
vendor: "aws"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/aws-sigv4.json"
      title: "RubyGems publisher metadata for aws-sigv4"
      published: null
      accessed: "2026-12-03"
      quote: "Amazon Web Services Signature Version 4 signing library. Generates sigv4 signature for HTTP requests."
signatures:
  status: not-pq
  since_version: null
  algorithm: ECDSA
  note: The signer uses HMAC-SHA-256 for the default SigV4 mode. Selecting SigV4a uses ECDSA on P-256 with SHA-256 for request authentication.
  sources:
    - url: https://raw.githubusercontent.com/aws/aws-sdk-ruby/version-3/gems/aws-sigv4/lib/aws-sigv4/signer.rb
      title: raw.githubusercontent.com · signer.rb
      published: null
      accessed: 2026-12-03
      quote: AWS4-ECDSA-P256-SHA256
    - url: https://raw.githubusercontent.com/aws/aws-sdk-ruby/version-3/gems/aws-sigv4/lib/aws-sigv4/signer.rb
      title: AWS Ruby signer default
      published: null
      accessed: 2026-12-10
      quote: options.fetch(:signing_algorithm, :sigv4)
    - url: https://raw.githubusercontent.com/aws/aws-sdk-ruby/version-3/gems/aws-sigv4/lib/aws-sigv4/signer.rb
      title: AWS Ruby signer SigV4a algorithm
      published: null
      accessed: 2026-12-10
      quote: AWS4-ECDSA-P256-SHA256
summary: "The aws-sigv4 gem signs AWS requests with HMAC-SHA-256 by default. Selecting SigV4a uses ECDSA on P-256 with SHA-256."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://rubygems.org/api/v1/gems/aws-sigv4.json
    title: RubyGems publisher metadata for aws-sigv4
    published: null
    accessed: '2026-12-03'
    quote: Amazon Web Services Signature Version 4 signing library. Generates sigv4 signature for HTTP requests.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/aws/aws-sdk-ruby/version-3/gems/aws-sigv4/lib/aws-sigv4/signer.rb
    title: raw.githubusercontent.com · signer.rb
    published: null
    accessed: '2026-12-03'
    quote: AWS4-ECDSA-P256-SHA256
    id: signatures-1
scopes:
  - id: token-signing
    label: AWS SigV4 and SigV4a request signing
    operation: token-signing
    plane: data
    applies_when: The Ruby gem’s AWS request signing operations. Service HTTPS is separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: SigV4 is HMAC and SigV4a uses classical ECDSA P-256.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

The aws-sigv4 gem signs AWS requests with HMAC-SHA-256 by default. Selecting SigV4a uses ECDSA on P-256 with SHA-256.
