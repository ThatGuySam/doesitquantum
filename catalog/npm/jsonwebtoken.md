---
schema_version: 3
description: JSON Web Token implementation (symmetric and asymmetric).
description_source: https://registry.npmjs.org/jsonwebtoken/latest
latest_known_version: 9.0.3
latest_known_version_source: https://registry.npmjs.org/jsonwebtoken/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/jsonwebtoken
dependencies:
  - target: npm/jws
    constraint: ^4.0.1
    usage: runtime
    source: https://registry.npmjs.org/jsonwebtoken/9.0.3
    basis: declared
  - target: npm/lodash.includes
    constraint: ^4.3.0
    usage: runtime
    source: https://registry.npmjs.org/jsonwebtoken/9.0.3
    basis: declared
  - target: npm/lodash.isboolean
    constraint: ^3.0.3
    usage: runtime
    source: https://registry.npmjs.org/jsonwebtoken/9.0.3
    basis: declared
  - target: npm/lodash.isinteger
    constraint: ^4.0.4
    usage: runtime
    source: https://registry.npmjs.org/jsonwebtoken/9.0.3
    basis: declared
  - target: npm/lodash.isnumber
    constraint: ^3.0.3
    usage: runtime
    source: https://registry.npmjs.org/jsonwebtoken/9.0.3
    basis: declared
  - target: npm/lodash.isplainobject
    constraint: ^4.0.6
    usage: runtime
    source: https://registry.npmjs.org/jsonwebtoken/9.0.3
    basis: declared
  - target: npm/lodash.isstring
    constraint: ^4.0.1
    usage: runtime
    source: https://registry.npmjs.org/jsonwebtoken/9.0.3
    basis: declared
  - target: npm/lodash.once
    constraint: ^4.0.0
    usage: runtime
    source: https://registry.npmjs.org/jsonwebtoken/9.0.3
    basis: declared
  - target: npm/ms
    constraint: ^2.1.1
    usage: runtime
    source: https://registry.npmjs.org/jsonwebtoken/9.0.3
    basis: declared
  - target: npm/semver
    constraint: ^7.5.4
    usage: runtime
    source: https://registry.npmjs.org/jsonwebtoken/9.0.3
    basis: declared
id: "jsonwebtoken"
name: jsonwebtoken (npm)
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
summary: "The Node.js jsonwebtoken package supports classical and symmetric JWT algorithms, including RS256."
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
    applies_when: The application uses jsonwebtoken to sign or verify a JWT.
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
        applies_when: The package calls jws to create or verify the token’s signature.
        feature: JWS creation and verification
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 9.0.3 registry record declares this package. Check the installed version and selected configuration for the named operation.
---

The Node.js jsonwebtoken package supports classical and symmetric JWT algorithms, including RS256.
