---
schema_version: 2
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
summary: "Review the package’s key exchange and signature paths where it is used."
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
    applies_when: Review the package’s key exchange and signature paths where it is used.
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
---

Review the package’s key exchange and signature paths where it is used.
