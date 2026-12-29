---
schema_version: 3
description: This Go library creates, parses, signs, and validates JSON Web Tokens.
description_source: https://github.com/golang-jwt/jwt
latest_known_version: v5.4.0
latest_known_version_source: https://proxy.golang.org/github.com/golang-jwt/jwt/v5/@latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases:
  - go/github.com/golang-jwt/jwt/v4
  - go/github.com/golang-jwt/jwt/v5
registry: go/github.com/golang-jwt/jwt/v5
dependencies: []
id: github.com/golang-jwt/jwt
name: golang-jwt
kind: package
ecosystem: go
vendor: golang-jwt
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-applicable
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: https://github.com/golang-jwt/jwt
      title: golang-jwt/jwt repository description
      published: null
      accessed: 2026-12-03
      quote: Go implementation of JSON Web Tokens (JWT).
signatures:
  status: not-pq
  since_version: null
  algorithm: null
  note: The bundled supported methods are classical or symmetric and PR 561 adds ML-DSA for Go 1.27 and later. The current v5.4.0 release predates that merge.
  sources:
    - url: https://raw.githubusercontent.com/golang-jwt/jwt/v5.4.0/ed25519.go
      title: golang-jwt v5.4.0 EdDSA implementation
      published: null
      accessed: 2026-12-15
      quote: "SigningMethodEd25519 implements the EdDSA family."
    - url: https://github.com/golang-jwt/jwt/pull/561
      title: golang-jwt pull request 561
      published: null
      accessed: 2026-12-07
      quote: "Add ML-DSA signing methods for Go 1.27 and later"
summary: The golang-jwt v5.4.0 release bundles classical and symmetric signing methods. ML-DSA support for Go 1.27 was merged after that release.
last_verified: 2026-12-15
confidence: primary
headline_scope: token-signing
scope_sources:
  - url: https://github.com/golang-jwt/jwt
    title: golang-jwt/jwt repository description
    published: null
    accessed: 2026-12-03
    quote: Go implementation of JSON Web Tokens (JWT).
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/golang-jwt/jwt/v5.4.0/ed25519.go
    title: golang-jwt v5.4.0 EdDSA implementation
    published: null
    accessed: 2026-12-15
    quote: "SigningMethodEd25519 implements the EdDSA family."
    id: signatures-1
  - url: https://github.com/golang-jwt/jwt/pull/561
    title: golang-jwt pull request 561
    published: null
    accessed: 2026-12-07
    quote: "Add ML-DSA signing methods for Go 1.27 and later"
    id: signatures-2
scopes:
  - id: token-signing
    label: Local JWT signing and verification
    operation: token-signing
    plane: data
    applies_when: The application signs or verifies a token with the built-in methods in golang-jwt v5.4.0.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: The bundled supported methods are classical or symmetric and PR 561 adds ML-DSA for Go 1.27 and later. The current v5.4.0 release predates that merge.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
versions:
  - version: v3.2.2+incompatible
    released: 2021-07-30
    source: https://proxy.golang.org/github.com/golang-jwt/jwt/@v/v3.2.2+incompatible.info
    key_exchange:
      status: not-applicable
      since_version: null
      algorithm: null
      note: ""
      sources:
        - url: https://github.com/golang-jwt/jwt
          title: golang-jwt/jwt repository description
          published: null
          accessed: 2026-12-03
          quote: Go implementation of JSON Web Tokens (JWT).
    signatures:
      status: not-pq
      since_version: null
      algorithm: null
      note: The legacy module line uses classical and symmetric algorithm implementations.
      sources:
        - url: https://raw.githubusercontent.com/golang-jwt/jwt/v3.2.2/rsa.go
          title: raw.githubusercontent.com · rsa.go
          published: null
          accessed: 2026-12-03
          quote: SigningMethodRS256
    summary: Check JWT signature algorithm selection where this dependency is used.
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
    headline_scope: token-signing
    scope_sources:
      - url: https://github.com/golang-jwt/jwt
        title: golang-jwt/jwt repository description
        published: null
        accessed: 2026-12-03
        quote: Go implementation of JSON Web Tokens (JWT).
        id: key-exchange-1
      - url: https://raw.githubusercontent.com/golang-jwt/jwt/v3.2.2/rsa.go
        title: raw.githubusercontent.com · rsa.go
        published: null
        accessed: 2026-12-03
        quote: SigningMethodRS256
        id: signatures-1
    registry: go/github.com/golang-jwt/jwt
    dependencies: []
    applicability:
      value: applicable
      reason_code: direct
      reason: The product has documented network or public-key operations.
  - version: v4.0.0
    released: '2021-08-03'
    source: https://proxy.golang.org/github.com/golang-jwt/jwt/v4/@v/v4.0.0.info
    key_exchange:
      status: not-applicable
      since_version: null
      algorithm: null
      note: Signing a JWT does not negotiate a shared key.
      sources:
        - url: https://raw.githubusercontent.com/golang-jwt/jwt/v4.0.0/README.md
          title: JWT v4.0.0 signing and encryption
          published: null
          accessed: '2026-12-29'
          quote: It's important to know that JWT does not provide encryption, which means anyone who has access to the token can read its contents.
    signatures:
      status: not-pq
      since_version: null
      algorithm: HMAC SHA, RSA, RSA-PSS and ECDSA
      note: The documented signing methods in v4.0.0 use symmetric or classical algorithms. Applications can register custom methods.
      sources:
        - url: https://raw.githubusercontent.com/golang-jwt/jwt/v4.0.0/README.md
          title: JWT v4.0.0 supported signing methods
          published: null
          accessed: '2026-12-29'
          quote: Current supported signing algorithms are HMAC SHA, RSA, RSA-PSS, and ECDSA, though hooks are present for adding your own.
    summary: The v4.0.0 JWT package signs and verifies tokens locally. Custom signing methods require separate review.
    scopes:
      - id: token-signing
        label: Local JWT signing and verification
        operation: token-signing
        plane: data
        applies_when: The v4.0.0 JWT package signs and verifies tokens locally. Custom signing methods require separate review.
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
            note: The documented signing methods in v4.0.0 use symmetric or classical algorithms. Applications can register custom methods.
            basis: primary
            since_version: null
            algorithm: HMAC SHA, RSA, RSA-PSS and ECDSA
            source_refs:
              - signatures-1
        dependency_review:
          key_exchange: unreviewed
          signatures: unreviewed
        requirements: []
    headline_scope: token-signing
    scope_sources:
      - url: https://raw.githubusercontent.com/golang-jwt/jwt/v4.0.0/README.md
        title: JWT v4.0.0 signing and encryption
        published: null
        accessed: '2026-12-29'
        quote: It's important to know that JWT does not provide encryption, which means anyone who has access to the token can read its contents.
        id: key-exchange-1
      - url: https://raw.githubusercontent.com/golang-jwt/jwt/v4.0.0/README.md
        title: JWT v4.0.0 supported signing methods
        published: null
        accessed: '2026-12-29'
        quote: Current supported signing algorithms are HMAC SHA, RSA, RSA-PSS, and ECDSA, though hooks are present for adding your own.
        id: signatures-1
    registry: go/github.com/golang-jwt/jwt/v4
    dependencies: []
    applicability:
      value: applicable
      reason_code: direct
      reason: This package signs and verifies JSON Web Tokens.
  - version: v4.5.2
    released: 2025-03-21
    source: https://proxy.golang.org/github.com/golang-jwt/jwt/v4/@v/v4.5.2.info
    key_exchange:
      status: not-applicable
      since_version: null
      algorithm: null
      note: ""
      sources:
        - url: https://github.com/golang-jwt/jwt
          title: golang-jwt/jwt repository description
          published: null
          accessed: 2026-12-03
          quote: Go implementation of JSON Web Tokens (JWT).
    signatures:
      status: not-pq
      since_version: null
      algorithm: null
      note: The v4 bundled signature implementations are classical and symmetric.
      sources:
        - url: https://raw.githubusercontent.com/golang-jwt/jwt/v4.5.2/ed25519.go
          title: raw.githubusercontent.com · ed25519.go
          published: null
          accessed: 2026-12-03
          quote: SigningMethodEdDSA
    summary: Check JWT signature algorithm selection where this dependency is used.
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
            note: The v4 bundled signature implementations are classical and symmetric.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - signatures-1
        dependency_review:
          key_exchange: unreviewed
          signatures: unreviewed
        requirements: []
    headline_scope: token-signing
    scope_sources:
      - url: https://github.com/golang-jwt/jwt
        title: golang-jwt/jwt repository description
        published: null
        accessed: 2026-12-03
        quote: Go implementation of JSON Web Tokens (JWT).
        id: key-exchange-1
      - url: https://raw.githubusercontent.com/golang-jwt/jwt/v4.5.2/ed25519.go
        title: raw.githubusercontent.com · ed25519.go
        published: null
        accessed: 2026-12-03
        quote: SigningMethodEdDSA
        id: signatures-1
    registry: go/github.com/golang-jwt/jwt/v4
    dependencies: []
    applicability:
      value: applicable
      reason_code: direct
      reason: The product has documented network or public-key operations.
  - version: v5.4.0
    released: 2026-11-30
    source: https://proxy.golang.org/github.com/golang-jwt/jwt/v5/@v/v5.4.0.info
    key_exchange:
      status: not-applicable
      since_version: null
      algorithm: null
      note: ""
      sources:
        - url: https://github.com/golang-jwt/jwt
          title: golang-jwt/jwt repository description
          published: null
          accessed: 2026-12-03
          quote: Go implementation of JSON Web Tokens (JWT).
    signatures:
      status: not-pq
      since_version: null
      algorithm: null
      note: The bundled supported methods are classical or symmetric and PR 561 adds ML-DSA for Go 1.27 and later. The current v5.4.0 release predates that merge.
      sources:
        - url: https://raw.githubusercontent.com/golang-jwt/jwt/v5.3.1/ed25519.go
          title: raw.githubusercontent.com · ed25519.go
          published: null
          accessed: 2026-12-03
          quote: SigningMethodEdDSA
        - url: https://github.com/golang-jwt/jwt/issues/508
          title: Open upstream tracker
          published: 2026-05-07
          accessed: 2026-12-03
          quote: Support for ML-DSA (FIPS-204) post-quantum signing algorithm
    summary: Check JWT signature algorithm selection where this dependency is used.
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
          - signatures-2
        claims:
          - role: local
            capability: signatures
            status: not-pq
            note: The bundled supported methods are classical or symmetric and PR 561 adds ML-DSA for Go 1.27 and later. The current v5.4.0 release predates that merge.
            basis: primary
            since_version: null
            algorithm: null
            source_refs:
              - signatures-1
              - signatures-2
        dependency_review:
          key_exchange: unreviewed
          signatures: unreviewed
        requirements: []
    headline_scope: token-signing
    scope_sources:
      - url: https://github.com/golang-jwt/jwt
        title: golang-jwt/jwt repository description
        published: null
        accessed: 2026-12-03
        quote: Go implementation of JSON Web Tokens (JWT).
        id: key-exchange-1
      - url: https://raw.githubusercontent.com/golang-jwt/jwt/v5.3.1/ed25519.go
        title: raw.githubusercontent.com · ed25519.go
        published: null
        accessed: 2026-12-03
        quote: SigningMethodEdDSA
        id: signatures-1
      - url: https://github.com/golang-jwt/jwt/issues/508
        title: Open upstream tracker
        published: 2026-05-07
        accessed: 2026-12-03
        quote: Support for ML-DSA (FIPS-204) post-quantum signing algorithm
        id: signatures-2
    registry: go/github.com/golang-jwt/jwt/v5
    dependencies: []
    applicability:
      value: applicable
      reason_code: direct
      reason: The product has documented network or public-key operations.
---

The golang-jwt v5.4.0 release bundles classical and symmetric signing methods. ML-DSA support for Go 1.27 was merged after that release.

The [v5.4.0 source](https://raw.githubusercontent.com/golang-jwt/jwt/v5.4.0/ed25519.go) documents EdDSA. The [ML-DSA implementation on main](https://raw.githubusercontent.com/golang-jwt/jwt/main/mldsa.go), accessed 2026-12-15, says “Requires Go 1.27 or later.” [PR 561](https://github.com/golang-jwt/jwt/pull/561) merged on December 4, after the [November 30 release](https://proxy.golang.org/github.com/golang-jwt/jwt/v5/@latest).
