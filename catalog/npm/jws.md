---
schema_version: 3
description: Implementation of JSON Web Signatures.
description_source: https://registry.npmjs.org/jws/latest
latest_known_version: 4.0.1
latest_known_version_source: https://registry.npmjs.org/jws/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/jws
dependencies:
  - target: npm/jwa
    constraint: ^2.0.1
    usage: runtime
    source: https://registry.npmjs.org/jws/4.0.1
    basis: declared
  - target: npm/safe-buffer
    constraint: ^5.0.1
    usage: runtime
    source: https://registry.npmjs.org/jws/4.0.1
    basis: declared
id: "jws"
name: "jws"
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
    - url: "https://registry.npmjs.org/jws/latest"
      title: "npm publisher metadata for jws"
      published: null
      accessed: "2026-12-03"
      quote: "Implementation of JSON Web Signatures"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The supported JWS algorithms are classical or symmetric."
  sources:
    - url: "https://raw.githubusercontent.com/auth0/node-jws/master/readme.md"
      title: "raw.githubusercontent.com · readme.md"
      published: null
      accessed: "2026-12-03"
      quote: "RS256"
summary: "The jws package supports classical and symmetric JSON Web Signature algorithms, including RS256."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://registry.npmjs.org/jws/latest
    title: npm publisher metadata for jws
    published: null
    accessed: '2026-12-03'
    quote: Implementation of JSON Web Signatures
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/auth0/node-jws/master/readme.md
    title: raw.githubusercontent.com · readme.md
    published: null
    accessed: '2026-12-03'
    quote: RS256
    id: signatures-1
scopes:
  - id: token-signing
    label: JWS signing and verification
    operation: token-signing
    plane: data
    applies_when: The Node.js application selects a JWS algorithm for signing or verification.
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
        note: The supported JWS algorithms are classical or symmetric.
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

The jws package supports classical and symmetric JSON Web Signature algorithms, including RS256.
