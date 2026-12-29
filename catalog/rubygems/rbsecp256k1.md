---
schema_version: 3
description: Native extension gem for secp256k1 ECDSA and Schnorr signatures.
description_source: https://rubygems.org/api/v1/gems/rbsecp256k1.json
latest_known_version: 6.0.2
latest_known_version_source: https://rubygems.org/api/v1/gems/rbsecp256k1.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/rbsecp256k1
id: "rbsecp256k1"
name: "rbsecp256k1"
kind: "package"
ecosystem: "rubygems"
vendor: "etscrivner"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "This binding implements classical secp256k1 operations."
  sources:
    - url: "https://rubygems.org/api/v1/gems/rbsecp256k1.json"
      title: "RubyGems publisher metadata for rbsecp256k1"
      published: null
      accessed: "2026-12-03"
      quote: "secp256k1"
signatures:
  status: not-pq
  since_version: null
  algorithm: ECDSA, BIP340 Schnorr
  note: The gem implements ECDSA and Schnorr signatures on secp256k1. Signing mode is selected by the caller.
  sources:
    - url: https://rubygems.org/api/v1/gems/rbsecp256k1.json
      title: RubyGems publisher metadata for rbsecp256k1
      published: null
      accessed: 2026-12-03
      quote: secp256k1
    - url: https://rubygems.org/api/v1/gems/rbsecp256k1.json
      title: Upstream signature implementation
      published: null
      accessed: 2026-12-10
      quote: secp256k1 ECDSA and Schnorr signatures
summary: "The rbsecp256k1 gem supports classical ECDSA and BIP340 Schnorr signatures on secp256k1."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://rubygems.org/api/v1/gems/rbsecp256k1.json
    title: RubyGems publisher metadata for rbsecp256k1
    published: null
    accessed: '2026-12-03'
    quote: secp256k1
    id: key-exchange-1
  - url: https://rubygems.org/api/v1/gems/rbsecp256k1.json
    title: RubyGems publisher metadata for rbsecp256k1
    published: null
    accessed: '2026-12-03'
    quote: secp256k1
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key operations
    operation: primitive-api
    plane: data
    applies_when: The application uses rbsecp256k1 for operations on the secp256k1 curve.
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
        note: This binding implements classical secp256k1 operations.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: This binding implements classical secp256k1 operations.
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
  - target: rubygems/mini_portile2
    constraint: ~> 2.8
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rbsecp256k1/versions/6.0.2.json
    basis: declared
  - target: rubygems/pkg-config
    constraint: ~> 1.5
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rbsecp256k1/versions/6.0.2.json
    basis: declared
  - target: rubygems/rubyzip
    constraint: ~> 3.4
    usage: runtime
    source: https://rubygems.org/api/v2/rubygems/rbsecp256k1/versions/6.0.2.json
    basis: declared
---

The rbsecp256k1 gem supports classical ECDSA and BIP340 Schnorr signatures on secp256k1.
