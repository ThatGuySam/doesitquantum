---
schema_version: 3
description: Ente Cast displays photos from an Ente account on a compatible screen.
description_source: https://ente.com/blog/first-steps-to-post-quantum/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "ente-cast"
name: "Ente Photos (album casting)"
kind: "app"
ecosystem: "tool"
vendor: "Ente"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519 + ML-KEM"
  note: "The Photos client, pairing server and cast receiver must all support the new exchange. Older components can use the classical flow."
  sources:
    - url: "https://ente.com/blog/first-steps-to-post-quantum/"
      title: "First steps to post-quantum"
      published: "2026-08-18"
      accessed: "2026-12-03"
      quote: "The cast app now uses an X25519 + ML-KEM/Kyber exchange"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The cited documentation establishes key exchange. Evidence for post-quantum signatures is insufficient."
  sources: []
summary: "When you cast an album, updated Ente software automatically uses a hybrid exchange to share the album access details with the display."
last_verified: "2026-12-09"
confidence: "primary"
statement_hosts:
  - "ente.com"
statements:
  - url: "https://ente.com/blog/first-steps-to-post-quantum/"
    title: "Ente’s first steps toward post-quantum cryptography"
    published: "2026-08-18"
    accessed: "2026-12-03"
    quote: "Ente's cast flow now uses a hybrid X25519 + ML-KEM key exchange, the first step in our migration to post-quantum cryptography."
    publisher: "Ente"
    kind: "announcement"
headline_scope: device-pairing
scope_sources:
  - url: https://ente.com/blog/first-steps-to-post-quantum/
    title: First steps to post-quantum
    published: '2026-08-18'
    accessed: '2026-12-03'
    quote: The cast app now uses an X25519 + ML-KEM/Kyber exchange
    id: key-exchange-1
scopes:
  - id: device-pairing
    label: Ente album cast pairing
    operation: device-pairing
    plane: data
    applies_when: The Ente app and display exchange album access details using the documented cast app update.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
    claims:
      - role: peer
        capability: key_exchange
        status: pq-default
        note: The Photos client, pairing server and cast receiver must all support the new exchange. Older components can use the classical flow.
        basis: primary
        since_version: null
        algorithm: X25519 + ML-KEM
        source_refs:
          - key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/x25519
    constraint: Classical component of the Cast pairing hybrid.
    usage: possible
    basis: declared
    relationship: component
    scope: Classical component of the Cast pairing hybrid.
    source: https://ente.com/blog/first-steps-to-post-quantum/
---

When you cast an album, updated Ente software automatically uses a hybrid exchange to share the album access details with the display.

Open cast.ente.com on the display and pair it from Ente Photos. This rating covers casting an album. Sharing a link or inviting another user uses a separate flow.

## Official statements

- [Ente’s first steps toward post-quantum cryptography](<https://ente.com/blog/first-steps-to-post-quantum/>) · 2026-08-18
