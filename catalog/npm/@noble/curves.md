---
schema_version: 3
description: Audited and minimal JS implementation of elliptic curve cryptography.
description_source: https://registry.npmjs.org/@noble%2Fcurves/latest
latest_known_version: 2.5.0
latest_known_version_source: https://registry.npmjs.org/@noble%2Fcurves/latest
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/@noble/curves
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
    - url: "https://github.com/paulmillr/noble-curves/releases/tag/2.5.0"
      title: "noble-curves 2.5.0 release"
      published: null
      accessed: "2026-12-09"
      quote: "2.5.0"
summary: "Uses classical elliptic curves for key agreement and signatures."
last_verified: "2026-12-09"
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
dependencies:
  - target: npm/@noble/hashes
    constraint: 2.5.0
    usage: runtime
    source: https://registry.npmjs.org/%40noble%2Fcurves/2.5.0
    basis: declared
---

Uses classical elliptic curves for key agreement and signatures.
