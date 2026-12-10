---
schema_version: 3
description: Implements simple authorization for accessing Google APIs, and provides support for Application Default Credentials.
description_source: https://rubygems.org/api/v1/gems/googleauth.json
latest_known_version: 1.17.10
latest_known_version_source: https://rubygems.org/api/v1/gems/googleauth.json
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/googleauth
id: "googleauth"
name: "googleauth"
kind: "package"
ecosystem: "rubygems"
vendor: "googleapis"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from the configured Ruby HTTPS transport."
  sources:
    - url: "https://rubygems.org/api/v1/gems/googleauth.json"
      title: "RubyGems publisher metadata for googleauth"
      published: null
      accessed: "2026-12-03"
      quote: "Implements simple authorization for accessing Google APIs, and provides support for Application Default Credentials."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The shipped service-account JWT signing path uses RSA."
  sources:
    - url: "https://raw.githubusercontent.com/googleapis/google-auth-library-ruby/main/lib/googleauth/service_account.rb"
      title: "raw.githubusercontent.com · service_account.rb"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSL::PKey::RSA.new(private_key)"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://rubygems.org/api/v1/gems/googleauth.json
    title: RubyGems publisher metadata for googleauth
    published: null
    accessed: '2026-12-03'
    quote: Implements simple authorization for accessing Google APIs, and provides support for Application Default Credentials.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/googleapis/google-auth-library-ruby/main/lib/googleauth/service_account.rb
    title: raw.githubusercontent.com · service_account.rb
    published: null
    accessed: '2026-12-03'
    quote: OpenSSL::PKey::RSA.new(private_key)
    id: signatures-1
scopes:
  - id: token-signing
    label: Local token signing and verification
    operation: token-signing
    plane: data
    applies_when: Review the package’s key exchange and signature paths where it is used.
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
        note: The shipped service-account JWT signing path uses RSA.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: rubygems/faraday
    constraint: ">= 1.0, < 3.a"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/googleauth/versions/1.17.10.json
    basis: declared
  - target: rubygems/google-cloud-env
    constraint: ~> 2.2
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/googleauth/versions/1.17.10.json
    basis: declared
  - target: rubygems/google-logging-utils
    constraint: ~> 0.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/googleauth/versions/1.17.10.json
    basis: declared
  - target: rubygems/jwt
    constraint: ">= 1.4, < 4.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/googleauth/versions/1.17.10.json
    basis: declared
  - target: rubygems/os
    constraint: ">= 0.9, < 2.0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/googleauth/versions/1.17.10.json
    basis: declared
  - target: rubygems/pstore
    constraint: ~> 0.1
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/googleauth/versions/1.17.10.json
    basis: declared
  - target: rubygems/signet
    constraint: ">= 0.16, < 2.a"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/googleauth/versions/1.17.10.json
    basis: declared
---

Review the package’s key exchange and signature paths where it is used.
