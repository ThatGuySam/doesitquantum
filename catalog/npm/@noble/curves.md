---
schema_version: 2
id: "@noble/curves"
name: "@noble/curves"
kind: "package"
ecosystem: "npm"
vendor: "paulmillr"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The agreement APIs use classical curves."
  sources:
    - url: "https://raw.githubusercontent.com/paulmillr/noble-curves/main/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "We provide ECDH over all Weierstrass curves, and over 2 Montgomery curves"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The signature APIs in this package use classical curves."
  sources:
    - url: "https://raw.githubusercontent.com/paulmillr/noble-curves/main/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "break elliptic curve cryptography (both ECDSA / EdDSA & ECDH)"
summary: "Uses classical elliptic curves for key agreement and signatures."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://raw.githubusercontent.com/paulmillr/noble-curves/main/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: We provide ECDH over all Weierstrass curves, and over 2 Montgomery curves
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/paulmillr/noble-curves/main/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: break elliptic curve cryptography (both ECDSA / EdDSA & ECDH)
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: Uses classical elliptic curves for key agreement and signatures.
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
        note: The agreement APIs use classical curves.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The signature APIs in this package use classical curves.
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

Uses classical elliptic curves for key agreement and signatures.
