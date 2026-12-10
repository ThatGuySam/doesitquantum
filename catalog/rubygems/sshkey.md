---
schema_version: 3
description: Generate private/public SSH keypairs using pure Ruby.
description_source: https://rubygems.org/api/v1/gems/sshkey.json
latest_known_version: 3.0.0
latest_known_version_source: https://rubygems.org/api/v1/gems/sshkey.json
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: rubygems/sshkey
dependencies: []
id: "sshkey"
name: "sshkey"
kind: "package"
ecosystem: "rubygems"
vendor: "bensie"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://rubygems.org/api/v1/gems/sshkey.json"
      title: "RubyGems publisher metadata for sshkey"
      published: null
      accessed: "2026-12-03"
      quote: "Generate private/public SSH keypairs using pure Ruby"
signatures:
  status: not-pq
  since_version: null
  algorithm: RSA, ECDSA, Ed25519
  note: Key generation supports RSA, ECDSA and Ed25519 as documented by the library.
  sources:
    - url: https://raw.githubusercontent.com/bensie/sshkey/master/README.md
      title: raw.githubusercontent.com · README.md
      published: null
      accessed: 2026-12-03
      quote: Generate and inspect SSH keys (RSA, ECDSA, and Ed25519, plus reading existing DSA keys)
    - url: https://rubygems.org/api/v1/gems/sshkey.json
      title: Upstream signature implementation
      published: null
      accessed: 2026-12-10
      quote: Generate private/public SSH keypairs
summary: "Check Classical SSH key generation and fingerprints where this dependency is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://rubygems.org/api/v1/gems/sshkey.json
    title: RubyGems publisher metadata for sshkey
    published: null
    accessed: '2026-12-03'
    quote: Generate private/public SSH keypairs using pure Ruby
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/bensie/sshkey/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: Generate and inspect SSH keys (RSA, ECDSA, and Ed25519, plus reading existing DSA keys)
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key operations
    operation: primitive-api
    plane: data
    applies_when: Check Classical SSH key generation and fingerprints where this dependency is used.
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
        note: Check Classical SSH key generation and fingerprints where this dependency is used.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The gem generates classical signing keys.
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

Check Classical SSH key generation and fingerprints where this dependency is used.
