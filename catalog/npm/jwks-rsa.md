---
schema_version: 3
description: Library to retrieve RSA public keys from a JWKS endpoint.
description_source: https://registry.npmjs.org/jwks-rsa/latest
latest_known_version: 4.1.0
latest_known_version_source: https://registry.npmjs.org/jwks-rsa/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-11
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
  status: pq-opt-in
  since_version: null
  algorithm: X25519MLKEM768
  note: Use an HTTPS JWKS URI and a supported Node.js build with OpenSSL 3.5+, such as the official 22.20 release. The JWKS endpoint must negotiate X25519MLKEM768 in TLS 1.3.
  sources:
    - id: search-20261210-key-exchange-1
      url: https://raw.githubusercontent.com/auth0/node-jwks-rsa/v4.1.0/src/wrappers/request.js
      title: raw.githubusercontent.com · wrappers/request.js
      published: null
      accessed: 2026-12-11
      quote: "const httpRequestLib = protocol === 'https:' ? https : http;"
    - id: search-20261210-key-exchange-2
      url: https://nodejs.org/en/blog/release/v22.20.0
      title: nodejs.org · release/v22.20.0
      published: null
      accessed: 2026-12-11
      quote: Node.js now bundles OpenSSL 3.5.2.
    - id: search-20261210-key-exchange-3
      url: https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md
      title: raw.githubusercontent.com · openssl-3.5.0/NEWS.md
      published: null
      accessed: 2026-12-11
      quote: The default TLS keyshares have been changed to offer X25519MLKEM768
  requires:
    - setting
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: The package retrieves signing keys and delegates HTTPS authentication to Node. The JWKS endpoint certificate and applicable Node/OpenSSL configuration were not established. JWT verification occurs in the caller.
  sources:
    - id: search-20261210-signatures-1
      url: https://raw.githubusercontent.com/auth0/node-jwks-rsa/v4.1.0/README.md
      title: raw.githubusercontent.com · v4.1.0/README.md
      published: null
      accessed: 2026-12-11
      quote: retrieve a signing key that matches a specific
    - id: search-20261210-signatures-2
      url: https://raw.githubusercontent.com/auth0/node-jwks-rsa/v4.1.0/src/wrappers/request.js
      title: raw.githubusercontent.com · wrappers/request.js
      published: null
      accessed: 2026-12-11
      quote: "const httpRequestLib = protocol === 'https:' ? https : http;"
summary: jwks-rsa can retrieve signing keys over hybrid TLS with a compatible HTTPS endpoint and Node build. That exchange does not determine how a token is signed.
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
    applies_when: jwks-rsa can retrieve signing keys over hybrid TLS with a compatible HTTPS endpoint and Node build. That exchange does not determine how a token is signed.
    roles:
      - client
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: client
        capability: key_exchange
        status: pq-opt-in
        note: Use an HTTPS JWKS URI and a supported Node.js build with OpenSSL 3.5+, such as the official 22.20 release. The JWKS endpoint must negotiate X25519MLKEM768 in TLS 1.3.
        basis: primary
        since_version: null
        algorithm: X25519MLKEM768
        source_refs:
          - search-20261210-key-exchange-1
          - search-20261210-key-exchange-2
          - search-20261210-key-exchange-3
      - role: client
        capability: signatures
        status: unknown
        note: The package retrieves signing keys and delegates HTTPS authentication to Node. The JWKS endpoint certificate and applicable Node/OpenSSL configuration were not established. JWT verification occurs in the caller.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-20261210-signatures-1
          - search-20261210-signatures-2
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

jwks-rsa can retrieve signing keys over hybrid TLS with a compatible HTTPS endpoint and Node build. That exchange does not determine how a token is signed.
