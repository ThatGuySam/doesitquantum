---
schema_version: 3
description: EC cryptography.
description_source: https://registry.npmjs.org/elliptic/latest
latest_known_version: 6.6.1
latest_known_version_source: https://registry.npmjs.org/elliptic/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/elliptic
id: "elliptic"
name: "elliptic"
kind: "package"
ecosystem: "npm"
vendor: "indutny"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The supported curves and exported algorithms are classical."
  sources:
    - url: "https://raw.githubusercontent.com/indutny/elliptic/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "Supported curves"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The supported curves and exported algorithms are classical."
  sources:
    - url: "https://raw.githubusercontent.com/indutny/elliptic/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "Supported curves"
summary: "The elliptic JavaScript library supports classical elliptic curves for key agreement and signatures."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://raw.githubusercontent.com/indutny/elliptic/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: Supported curves
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/indutny/elliptic/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: Supported curves
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: The application uses elliptic for key agreement or signatures on one of its supported curves.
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
        note: The supported curves and exported algorithms are classical.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The supported curves and exported algorithms are classical.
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
  - target: npm/bn.js
    constraint: ^4.11.9
    usage: runtime
    source: https://registry.npmjs.org/elliptic/6.6.1
    basis: declared
  - target: npm/brorand
    constraint: ^1.1.0
    usage: runtime
    source: https://registry.npmjs.org/elliptic/6.6.1
    basis: declared
  - target: npm/hash.js
    constraint: ^1.0.0
    usage: runtime
    source: https://registry.npmjs.org/elliptic/6.6.1
    basis: declared
  - target: npm/hmac-drbg
    constraint: ^1.0.1
    usage: runtime
    source: https://registry.npmjs.org/elliptic/6.6.1
    basis: declared
  - target: npm/inherits
    constraint: ^2.0.4
    usage: runtime
    source: https://registry.npmjs.org/elliptic/6.6.1
    basis: declared
  - target: npm/minimalistic-assert
    constraint: ^1.0.1
    usage: runtime
    source: https://registry.npmjs.org/elliptic/6.6.1
    basis: declared
  - target: npm/minimalistic-crypto-utils
    constraint: ^1.0.1
    usage: runtime
    source: https://registry.npmjs.org/elliptic/6.6.1
    basis: declared
---

The elliptic JavaScript library supports classical elliptic curves for key agreement and signatures.
