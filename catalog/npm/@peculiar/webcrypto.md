---
schema_version: 2
id: "@peculiar/webcrypto"
name: "@peculiar/webcrypto"
kind: "package"
ecosystem: "npm"
vendor: "PeculiarVentures"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The published polyfill lists classical asymmetric providers. Native Web Crypto capabilities can differ."
  sources:
    - url: "https://raw.githubusercontent.com/PeculiarVentures/webcrypto/master/src/subtle.ts"
      title: "raw.githubusercontent.com · subtle.ts"
      published: null
      accessed: "2026-12-03"
      quote: "this.providers.set(new EcdsaProvider());"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The published polyfill lists classical asymmetric providers. Native Web Crypto capabilities can differ."
  sources:
    - url: "https://raw.githubusercontent.com/PeculiarVentures/webcrypto/master/src/subtle.ts"
      title: "raw.githubusercontent.com · subtle.ts"
      published: null
      accessed: "2026-12-03"
      quote: "this.providers.set(new EcdsaProvider());"
summary: "The reviewed polyfill registers classical asymmetric providers."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://raw.githubusercontent.com/PeculiarVentures/webcrypto/master/src/subtle.ts
    title: raw.githubusercontent.com · subtle.ts
    published: null
    accessed: '2026-12-03'
    quote: this.providers.set(new EcdsaProvider());
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/PeculiarVentures/webcrypto/master/src/subtle.ts
    title: raw.githubusercontent.com · subtle.ts
    published: null
    accessed: '2026-12-03'
    quote: this.providers.set(new EcdsaProvider());
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: The reviewed polyfill registers classical asymmetric providers.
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
        note: The published polyfill lists classical asymmetric providers. Native Web Crypto capabilities can differ.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The published polyfill lists classical asymmetric providers. Native Web Crypto capabilities can differ.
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

The reviewed polyfill registers classical asymmetric providers.
