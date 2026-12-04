---
schema_version: 2
id: "ecdsa"
name: "ecdsa"
kind: "package"
ecosystem: "rubygems"
vendor: "DavidEGrayson"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/ecdsa.json"
      title: "RubyGems publisher metadata for ecdsa"
      published: null
      accessed: "2026-12-03"
      quote: "This gem implements the Ellipctic Curve Digital Signature Algorithm (ECDSA) almost entirely in pure Ruby."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The gem implements ECDSA."
  sources:
    - url: "https://raw.githubusercontent.com/DavidEGrayson/ruby_ecdsa/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "Elliptic Curve Digital Signature Algorithm"
summary: "Check ECDSA where this dependency is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://rubygems.org/api/v1/gems/ecdsa.json
    title: RubyGems publisher metadata for ecdsa
    published: null
    accessed: '2026-12-03'
    quote: This gem implements the Ellipctic Curve Digital Signature Algorithm (ECDSA) almost entirely in pure Ruby.
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/DavidEGrayson/ruby_ecdsa/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: Elliptic Curve Digital Signature Algorithm
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key operations
    operation: primitive-api
    plane: data
    applies_when: Check ECDSA where this dependency is used.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-applicable
        note: Check ECDSA where this dependency is used.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The gem implements ECDSA.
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

Check ECDSA where this dependency is used.
