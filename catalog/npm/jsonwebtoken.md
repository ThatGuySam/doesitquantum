---
schema_version: 2
id: "jsonwebtoken"
name: "jsonwebtoken"
kind: "package"
ecosystem: "npm"
vendor: "auth0"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://registry.npmjs.org/jsonwebtoken/latest"
      title: "npm publisher metadata for jsonwebtoken"
      published: null
      accessed: "2026-12-03"
      quote: "JSON Web Token implementation (symmetric and asymmetric)"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The documented JWS algorithm list is classical or symmetric."
  sources:
    - url: "https://raw.githubusercontent.com/auth0/node-jsonwebtoken/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "RS256"
summary: "Check RSA, ECDSA and HMAC JWT where this dependency is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://registry.npmjs.org/jsonwebtoken/latest
    title: npm publisher metadata for jsonwebtoken
    published: null
    accessed: '2026-12-03'
    quote: JSON Web Token implementation (symmetric and asymmetric)
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/auth0/node-jsonwebtoken/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: RS256
    id: signatures-1
  - id: registry-1
    url: https://registry.npmjs.org/jsonwebtoken/9.0.3
    title: jsonwebtoken 9.0.3 registry dependency declaration
    quote: '"jws":"^4.0.1"'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: token-signing
    label: JWT signing and verification
    operation: token-signing
    plane: data
    applies_when: Check RSA, ECDSA and HMAC JWT where this dependency is used.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - registry-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: The documented JWS algorithm list is classical or symmetric.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: signatures
        group: jws
        target: npm/jws
        version_constraint: ^4.0.1
        applies_when: Check RSA, ECDSA and HMAC JWT where this dependency is used.
        feature: JWS creation and verification
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 9.0.3 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

Check RSA, ECDSA and HMAC JWT where this dependency is used.
