---
schema_version: 3
description: Port of TweetNaCl cryptographic library to JavaScript.
description_source: https://registry.npmjs.org/tweetnacl/latest
latest_known_version: 1.0.3
latest_known_version_source: https://registry.npmjs.org/tweetnacl/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: npm/tweetnacl
id: "tweetnacl"
name: "tweetnacl"
kind: "package"
ecosystem: "npm"
vendor: "dchest"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The public-key box uses Curve25519."
  sources:
    - url: "https://raw.githubusercontent.com/dchest/tweetnacl-js/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "X25519"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The signing API uses Ed25519."
  sources:
    - url: "https://raw.githubusercontent.com/dchest/tweetnacl-js/master/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "Ed25519"
summary: "TweetNaCl.js uses X25519 for public-key box encryption and Ed25519 for signatures."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://raw.githubusercontent.com/dchest/tweetnacl-js/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: X25519
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/dchest/tweetnacl-js/master/README.md
    title: raw.githubusercontent.com · README.md
    published: null
    accessed: '2026-12-03'
    quote: Ed25519
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
    applies_when: The JavaScript application calls the TweetNaCl box or signature API.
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
        note: The public-key box uses Curve25519.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The signing API uses Ed25519.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies: []
---

TweetNaCl.js uses X25519 for public-key box encryption and Ed25519 for signatures.
