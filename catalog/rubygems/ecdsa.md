---
schema_version: 3
description: This gem implements the Ellipctic Curve Digital Signature Algorithm (ECDSA) almost entirely in pure Ruby.
description_source: https://rubygems.org/api/v1/gems/ecdsa.json
latest_known_version: 1.2.0
latest_known_version_source: https://rubygems.org/api/v1/gems/ecdsa.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/ecdsa
dependencies: []
id: "ecdsa"
name: ecdsa (Ruby gem)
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
  status: not-pq
  since_version: null
  algorithm: ECDSA
  note: The gem implements ECDSA signing and verification in Ruby.
  sources:
    - url: https://raw.githubusercontent.com/DavidEGrayson/ruby_ecdsa/master/README.md
      title: raw.githubusercontent.com · README.md
      published: null
      accessed: 2026-12-03
      quote: Elliptic Curve Digital Signature Algorithm
    - url: https://rubygems.org/api/v1/gems/ecdsa.json
      title: Upstream signature implementation
      published: null
      accessed: 2026-12-10
      quote: Ellipctic Curve Digital Signature Algorithm (ECDSA)
summary: "The Ruby ecdsa gem signs and verifies messages with classical ECDSA."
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
    applies_when: The application calls the ecdsa gem to create or verify a signature.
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
        note: The ECDSA signature API does not negotiate shared keys.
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

The Ruby ecdsa gem signs and verifies messages with classical ECDSA.
