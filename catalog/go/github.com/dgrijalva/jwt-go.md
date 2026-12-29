---
schema_version: 3
description: This Go library creates, parses, signs, and validates JSON Web Tokens.
description_source: https://github.com/dgrijalva/jwt-go
latest_known_version: v3.2.0+incompatible
latest_known_version_source: https://proxy.golang.org/github.com/dgrijalva/jwt-go/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: go/github.com/dgrijalva/jwt-go
dependencies: []
id: "github.com/dgrijalva/jwt-go"
name: "github.com/dgrijalva/jwt-go"
kind: "package"
ecosystem: "go"
vendor: "dgrijalva"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://github.com/dgrijalva/jwt-go"
      title: "dgrijalva/jwt-go repository description"
      published: null
      accessed: "2026-12-03"
      quote: "ARCHIVE - Golang implementation of JSON Web Tokens (JWT). This project is now maintained at:"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The original archived implementation bundled classical and symmetric signature methods."
  sources:
    - url: "https://raw.githubusercontent.com/dgrijalva/jwt-go/v3.2.0/rsa.go"
      title: "raw.githubusercontent.com · rsa.go"
      published: null
      accessed: "2026-12-03"
      quote: "SigningMethodRS256"
summary: "The archived dgrijalva/jwt-go implementation bundles classical and symmetric JWT signing methods, including RS256."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://github.com/dgrijalva/jwt-go
    title: dgrijalva/jwt-go repository description
    published: null
    accessed: '2026-12-03'
    quote: 'ARCHIVE - Golang implementation of JSON Web Tokens (JWT). This project is now maintained at:'
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/dgrijalva/jwt-go/v3.2.0/rsa.go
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
    applies_when: The Go application signs or verifies JWTs with the archived jwt-go module.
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
        note: The original archived implementation bundled classical and symmetric signature methods.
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

The archived dgrijalva/jwt-go implementation bundles classical and symmetric JWT signing methods, including RS256.
