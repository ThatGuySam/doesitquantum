---
schema_version: 3
description: JWA, JWS, JWE, JWT, JWK, JWKS for Node.js, Browser, Cloudflare Workers, Deno, Bun.
description_source: https://registry.npmjs.org/jose/latest
latest_known_version: 6.3.2
latest_known_version_source: https://registry.npmjs.org/jose/latest
latest_known_version_checked: 2027-01-02
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/jose
id: "jose"
name: "jose"
kind: "package"
ecosystem: "npm"
vendor: "panva"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The built-in JWE key management table in 6.3.1 lists RSA, ECDH and symmetric options."
  sources:
    - url: "https://raw.githubusercontent.com/panva/jose/v6.3.1/src/lib/jwe_algorithms.ts"
      title: "jose 6.3.1 JWE algorithms"
      published: null
      accessed: "2026-12-20"
      quote: "'ECDH-ES': ecdh('direct-key-agreement'),"
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "6.1.0"
  algorithm: "ML-DSA"
  note: "Select an ML-DSA JWS algorithm and use a runtime with the corresponding Web Crypto support."
  sources:
    - url: "https://github.com/panva/jose/releases/tag/v6.1.0"
      title: "panva/jose v6.1.0 release notes"
      published: "2025-08-27"
      accessed: "2026-12-03"
      quote: "support for the ML-DSA PQC Algorithm Identifiers"
    - id: current-jws
      url: https://raw.githubusercontent.com/panva/jose/v6.3.1/src/lib/jws_algorithms.ts
      title: jose 6.3.1 JWS algorithms
      published: null
      accessed: 2026-12-20
      quote: "'ML-DSA-44': mldsa(44), 'ML-DSA-65': mldsa(65), 'ML-DSA-87': mldsa(87),"
    - url: "https://raw.githubusercontent.com/panva/jose/v6.3.1/src/key/generate_key_pair.ts"
      title: "jose ML-DSA key generation example"
      published: null
      accessed: "2026-12-28"
      quote: "const { publicKey, privateKey } = await jose.generateKeyPair('ML-DSA-44')"
summary: "Choose an ML-DSA algorithm explicitly. The runtime must support the corresponding Web Crypto operations."
last_verified: "2026-12-20"
confidence: "primary"
statement_hosts:
  - "github.com/panva"
statements:
  - url: "https://github.com/panva/jose/releases/tag/v6.1.0"
    title: "Release v6.1.0 · panva/jose"
    publisher: "panva"
    published: "2025-08-27"
    accessed: "2026-12-03"
    kind: "release-notes"
    quote: "support for the ML-DSA PQC Algorithm Identifiers"
headline_scope: token-signing
scope_sources:
  - url: https://raw.githubusercontent.com/panva/jose/v6.3.1/src/lib/jwe_algorithms.ts
    title: jose 6.3.1 JWE algorithms
    published: null
    accessed: '2026-12-20'
    quote: '''ECDH-ES'': ecdh(''direct-key-agreement''),'
    id: key-exchange-1
  - url: https://github.com/panva/jose/releases/tag/v6.1.0
    title: panva/jose v6.1.0 release notes
    published: '2025-08-27'
    accessed: '2026-12-03'
    quote: support for the ML-DSA PQC Algorithm Identifiers
    id: signatures-1
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/panva/jose/v6.3.1/src/key/generate_key_pair.ts"
    title: "jose ML-DSA key generation example"
    published: null
    accessed: "2026-12-28"
    quote: "const { publicKey, privateKey } = await jose.generateKeyPair('ML-DSA-44')"
scopes:
  - id: token-signing
    label: JOSE token signing and encryption
    operation: token-signing
    plane: data
    applies_when: The application selects ML-DSA for JWS on a runtime with matching Web Crypto support. JWE key management uses RSA, ECDH or symmetric algorithms.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: The built-in JWE key management table in 6.3.1 lists RSA, ECDH and symmetric options.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: pq-opt-in
        note: Select an ML-DSA JWS algorithm and use a runtime with the corresponding Web Crypto support.
        basis: primary
        since_version: 6.1.0
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - current-jws
          - signatures-setup
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies: []
---

Choose an ML-DSA algorithm explicitly. The runtime must support the corresponding Web Crypto operations.

## Official statements

- [Release v6.1.0 · panva/jose](<https://github.com/panva/jose/releases/tag/v6.1.0>) · 2025-08-27
