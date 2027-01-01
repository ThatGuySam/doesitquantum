---
schema_version: 3
description: A pure ruby implementation of the RFC 7519 OAuth JSON Web Token (JWT) standard.
description_source: https://rubygems.org/api/v1/gems/jwt.json
latest_known_version: 3.6.1
latest_known_version_source: https://rubygems.org/api/v1/gems/jwt.json
latest_known_version_checked: 2027-01-01
status_changed: 2026-12-22
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/jwt
dependencies:
  - target: rubygems/base64
    constraint: ">= 0"
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/jwt/versions/3.6.1.json
    basis: declared
id: "jwt"
name: "jwt"
kind: "package"
ecosystem: "rubygems"
vendor: "jwt"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/jwt.json"
      title: "RubyGems publisher metadata for jwt"
      published: null
      accessed: "2026-12-03"
      quote: "A pure ruby implementation of the RFC 7519 OAuth JSON Web Token (JWT) standard."
signatures:
  status: pq-opt-in
  requires: [api-call]
  since_version: 3.5.0
  algorithm: ML-DSA
  note: JWT 3.5.0 supports ML-DSA-44, ML-DSA-65 and ML-DSA-87. Select the algorithm and matching key with OpenSSL 3.5+ and the openssl gem 3.0+.
  sources:
    - url: https://raw.githubusercontent.com/jwt/ruby-jwt/v3.5.0/CHANGELOG.md
      title: Ruby JWT 3.5.0 changelog
      published: null
      accessed: 2026-12-22
      quote: "Add the ML-DSA algorithms and the AKP key type (RFC 9964)"
    - url: https://raw.githubusercontent.com/jwt/ruby-jwt/v3.5.0/README.md
      title: Ruby JWT 3.5.0 ML-DSA requirements
      published: null
      accessed: 2026-12-22
      quote: "They require OpenSSL 3.5 or later, and version 3.0 or later of the openssl gem."
    - url: https://raw.githubusercontent.com/jwt/ruby-jwt/v3.5.0/README.md
      title: Ruby JWT 3.5.0 signing example
      published: null
      accessed: 2026-12-22
      quote: "token = JWT.encode(payload, ml_dsa_private, 'ML-DSA-87')"
    - url: https://raw.githubusercontent.com/jwt/ruby-jwt/v3.6.0/README.md
      title: Ruby JWT 3.6.0 ML-DSA verification
      published: null
      accessed: 2026-12-31
      quote: "decoded_token = JWT.decode(token, ml_dsa_public, true, { algorithm: 'ML-DSA-87' })"
summary: "JWT 3.5.0 adds optional ML-DSA signing and verification with OpenSSL 3.5+ and the openssl gem 3.0+."
last_verified: "2026-12-31"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://rubygems.org/api/v1/gems/jwt.json
    title: RubyGems publisher metadata for jwt
    published: null
    accessed: '2026-12-03'
    quote: A pure ruby implementation of the RFC 7519 OAuth JSON Web Token (JWT) standard.
    id: key-exchange-1
  - id: signatures-1
    url: https://raw.githubusercontent.com/jwt/ruby-jwt/v3.5.0/CHANGELOG.md
    title: Ruby JWT 3.5.0 changelog
    published: null
    accessed: 2026-12-22
    quote: "Add the ML-DSA algorithms and the AKP key type (RFC 9964)"
  - id: runtime-1
    url: https://raw.githubusercontent.com/jwt/ruby-jwt/v3.5.0/README.md
    title: Ruby JWT 3.5.0 ML-DSA requirements
    published: null
    accessed: 2026-12-22
    quote: "They require OpenSSL 3.5 or later, and version 3.0 or later of the openssl gem."
scopes:
  - id: token-signing
    label: Local token signing and verification
    operation: token-signing
    plane: data
    applies_when: JWT 3.5.0 adds optional ML-DSA signing and verification with OpenSSL 3.5+ and the openssl gem 3.0+.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: JWT 3.5.0 supports ML-DSA-44, ML-DSA-65 and ML-DSA-87. Select the algorithm and matching key with OpenSSL 3.5+ and the openssl gem 3.0+.
        basis: primary
        since_version: 3.5.0
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - runtime-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

JWT 3.5.0 adds optional ML-DSA signing and verification with OpenSSL 3.5+ and the openssl gem 3.0+.
