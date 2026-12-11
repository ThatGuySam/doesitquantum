---
schema_version: 3
description: Library to retrieve RSA public keys from a JWKS endpoint.
description_source: https://registry.npmjs.org/jwks-rsa/latest
latest_known_version: 4.1.0
latest_known_version_source: https://registry.npmjs.org/jwks-rsa/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/jwks-rsa
id: "jwks-rsa"
name: "jwks-rsa"
kind: "package"
ecosystem: "npm"
vendor: "auth0"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js HTTPS agent."
  sources:
    - url: "https://registry.npmjs.org/jwks-rsa/latest"
      title: "npm publisher metadata for jwks-rsa"
      published: null
      accessed: "2026-12-03"
      quote: "Library to retrieve RSA public keys from a JWKS endpoint"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Node.js HTTPS agent for retrieval."
  sources:
    - url: "https://registry.npmjs.org/jwks-rsa/latest"
      title: "npm publisher metadata for jwks-rsa"
      published: null
      accessed: "2026-12-03"
      quote: "Library to retrieve RSA public keys from a JWKS endpoint"
summary: "Check Node.js HTTPS agent for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: tls
scope_sources:
  - url: https://registry.npmjs.org/jwks-rsa/latest
    title: npm publisher metadata for jwks-rsa
    published: null
    accessed: '2026-12-03'
    quote: Library to retrieve RSA public keys from a JWKS endpoint
    id: key-exchange-1
  - url: https://registry.npmjs.org/jwks-rsa/latest
    title: npm publisher metadata for jwks-rsa
    published: null
    accessed: '2026-12-03'
    quote: Library to retrieve RSA public keys from a JWKS endpoint
    id: signatures-1
scopes:
  - id: tls
    label: Remote JWKS HTTPS fetch
    operation: tls
    plane: data
    applies_when: Check Node.js HTTPS agent for the effective algorithms.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: unknown
        note: Inherits from Node.js HTTPS agent.
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: npm/@types/jsonwebtoken
    constraint: ^9.0.4
    usage: runtime
    source: https://registry.npmjs.org/jwks-rsa/4.1.0
    basis: declared
  - target: npm/debug
    constraint: ^4.3.4
    usage: runtime
    source: https://registry.npmjs.org/jwks-rsa/4.1.0
    basis: declared
  - target: npm/jose
    constraint: ^6.1.3
    usage: runtime
    source: https://registry.npmjs.org/jwks-rsa/4.1.0
    basis: declared
    relationship: context
    scope: JOSE processing dependency. JWE key agreement and the HTTPS transport used to fetch JWKS are separate operations.
  - target: npm/limiter
    constraint: ^1.1.5
    usage: runtime
    source: https://registry.npmjs.org/jwks-rsa/4.1.0
    basis: declared
  - target: npm/lru-cache
    constraint: ^11.0.0
    usage: runtime
    source: https://registry.npmjs.org/jwks-rsa/4.1.0
    basis: declared
  - target: npm/lru-memoizer
    constraint: ^3.0.0
    usage: runtime
    source: https://registry.npmjs.org/jwks-rsa/4.1.0
    basis: declared
---

Check Node.js HTTPS agent for the effective algorithms.
