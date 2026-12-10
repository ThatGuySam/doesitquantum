---
schema_version: 3
description: A WebCrypto Polyfill for NodeJS.
description_source: https://registry.npmjs.org/@peculiar%2Fwebcrypto/latest
latest_known_version: 2.0.0
latest_known_version_source: https://registry.npmjs.org/@peculiar%2Fwebcrypto/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/@peculiar/webcrypto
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
dependencies:
  - target: npm/@peculiar/asn1-schema
    constraint: ^3.0.0
    usage: possible
    source: https://registry.npmjs.org/%40peculiar%2Fwebcrypto/2.0.0
    basis: declared
  - target: npm/@peculiar/json-schema
    constraint: ^3.0.0
    usage: possible
    source: https://registry.npmjs.org/%40peculiar%2Fwebcrypto/2.0.0
    basis: declared
  - target: npm/@peculiar/utils
    constraint: ^4.1.0
    usage: runtime
    source: https://registry.npmjs.org/%40peculiar%2Fwebcrypto/2.0.0
    basis: declared
  - target: npm/webcrypto-core
    constraint: ^2.0.0
    usage: possible
    source: https://registry.npmjs.org/%40peculiar%2Fwebcrypto/2.0.0
    basis: declared
---

The reviewed polyfill registers classical asymmetric providers.
