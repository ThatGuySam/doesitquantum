---
schema_version: 2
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
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The bundled algorithm list remains classical or symmetric. Applications can register a custom signer."
  sources:
    - url: "https://raw.githubusercontent.com/jwt/ruby-jwt/main/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "RS256 - RSA using SHA-256 hash algorithm"
summary: "Check JWS signing and verification where this dependency is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://rubygems.org/api/v1/gems/jwt.json
    title: RubyGems publisher metadata for jwt
    published: null
    accessed: '2026-12-03'
    quote: A pure ruby implementation of the RFC 7519 OAuth JSON Web Token (JWT) standard.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/jwt/ruby-jwt/main/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: RS256 - RSA using SHA-256 hash algorithm
    id: signatures-1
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
