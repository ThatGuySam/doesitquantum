---
schema_version: 3
description: This Go library creates, parses, signs, and validates JSON Web Tokens.
description_source: https://github.com/golang-jwt/jwt
latest_known_version: v3.2.2+incompatible
latest_known_version_source: https://proxy.golang.org/github.com/golang-jwt/jwt/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/github.com/golang-jwt/jwt
dependencies: []
id: "github.com/golang-jwt/jwt"
name: "github.com/golang-jwt/jwt"
kind: "package"
ecosystem: "go"
vendor: "golang-jwt"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/golang-jwt/jwt"
      title: "golang-jwt/jwt repository description"
      published: null
      accessed: "2026-12-03"
      quote: "Go implementation of JSON Web Tokens (JWT)."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The legacy module line uses classical and symmetric algorithm implementations."
  sources:
    - url: "https://raw.githubusercontent.com/golang-jwt/jwt/v3.2.2/rsa.go"
      title: "raw.githubusercontent.com · rsa.go"
      published: null
      accessed: "2026-12-03"
      quote: "SigningMethodRS256"
summary: "Check JWT signature algorithm selection where this dependency is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://github.com/golang-jwt/jwt
    title: golang-jwt/jwt repository description
    published: null
    accessed: '2026-12-03'
    quote: Go implementation of JSON Web Tokens (JWT).
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/golang-jwt/jwt/v3.2.2/rsa.go
    title: raw.githubusercontent.com · rsa.go
    published: null
    accessed: '2026-12-03'
    quote: SigningMethodRS256
    id: signatures-1
scopes:
  - id: token-signing
    label: Local JWT signing and verification
    operation: token-signing
    plane: data
    applies_when: Check JWT signature algorithm selection where this dependency is used.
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
        note: The legacy module line uses classical and symmetric algorithm implementations.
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

Check JWT signature algorithm selection where this dependency is used.
