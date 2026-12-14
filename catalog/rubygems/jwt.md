---
schema_version: 3
description: A pure ruby implementation of the RFC 7519 OAuth JSON Web Token (JWT) standard.
description_source: https://rubygems.org/api/v1/gems/jwt.json
latest_known_version: 3.4.0
latest_known_version_source: https://rubygems.org/api/v1/gems/jwt.json
latest_known_version_checked: 2026-12-06
status_changed: 2026-12-03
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
    source: https://rubygems.org/api/v2/rubygems/jwt/versions/3.4.0.json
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
  status: not-pq
  since_version: null
  algorithm: RSA, ECDSA
  note: JWT 3.4.0 lists RSA and ECDSA signing. The development README also lists ML-DSA. This rating covers the published gem.
  sources:
    - url: https://raw.githubusercontent.com/jwt/ruby-jwt/v3.4.0/README.md
      title: raw.githubusercontent.com · README.md
      published: null
      accessed: 2026-12-14
      quote: RS256 - RSA using SHA-256 hash algorithm
    - url: https://raw.githubusercontent.com/jwt/ruby-jwt/v3.4.0/README.md
      title: JWT 3.4.0 native algorithms
      published: null
      accessed: 2026-12-14
      quote: The jwt gem natively supports the NONE, HMAC, RSASSA, ECDSA and RSASSA-PSS algorithms via the openssl library.
    - url: https://raw.githubusercontent.com/jwt/ruby-jwt/v3.4.0/README.md
      title: JWT ECDSA options
      published: null
      accessed: 2026-12-14
      quote: ES256 - ECDSA using P-256 and SHA-256
    - url: https://raw.githubusercontent.com/jwt/ruby-jwt/main/README.md
      title: JWT development README on main
      published: null
      accessed: 2026-12-14
      quote: "RSASSA-PSS, and ML-DSA algorithms via the openssl library."
summary: "Check JWS signing and verification where this dependency is used."
last_verified: "2026-12-14"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://rubygems.org/api/v1/gems/jwt.json
    title: RubyGems publisher metadata for jwt
    published: null
    accessed: '2026-12-03'
    quote: A pure ruby implementation of the RFC 7519 OAuth JSON Web Token (JWT) standard.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/jwt/ruby-jwt/v3.4.0/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: 2026-12-14
    quote: RS256 - RSA using SHA-256 hash algorithm
    id: signatures-1
  - id: release-3-4-0
    url: https://github.com/jwt/ruby-jwt/releases/tag/v3.4.0
    title: Ruby JWT 3.4.0 release notes
    published: '2026-12-05'
    accessed: '2026-12-06'
    quote: 3.4.0 (2026-12-05)
scopes:
  - id: token-signing
    label: Local token signing and verification
    operation: token-signing
    plane: data
    applies_when: Check JWS signing and verification where this dependency is used.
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
        note: The bundled algorithm list remains classical or symmetric. Applications can register a custom signer.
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

Check JWS signing and verification where this dependency is used.
