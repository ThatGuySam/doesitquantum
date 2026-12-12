---
schema_version: 3
description: Ente Cast displays photos from an Ente account on a compatible screen.
description_source: https://ente.com/blog/first-steps-to-post-quantum/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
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
  status: not-applicable
  since_version: null
  algorithm: null
  note: The Cast pairing flow coordinates via a PIN and opens a sealed payload using the receiver’s keys. The documented pairing flow has no separate digital signature. This applies to Cast pairing. HTTPS transport and other Ente flows have separate authentication.
  sources:
    - url: https://ente.com/blog/first-steps-to-post-quantum/
      title: Ente — First steps to post-quantum
      published: null
      accessed: 2026-12-11
      quote: pairing to a web browser using a PIN
    - url: https://raw.githubusercontent.com/ente-io/ente/69a4ecda173c9df7ea0d1f79061e89fc4c01671e/web/apps/cast/src/services/pair.ts
      title: Ente Cast receiver pairing source
      published: null
      accessed: 2026-12-11
      quote: return openCastPayload(receiver, encryptedCastData);
summary: "When you cast an album, updated Ente software automatically uses a hybrid exchange to share the album access details with the display."
last_verified: 2026-12-11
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
    published: 2026-08-18
    accessed: 2026-12-03
    quote: The cast app now uses an X25519 + ML-KEM/Kyber exchange
    id: key-exchange-1
  - id: search-signatures-1
    url: https://ente.com/blog/first-steps-to-post-quantum/
    title: Ente — First steps to post-quantum
    published: null
    accessed: 2026-12-11
    quote: pairing to a web browser using a PIN
  - id: search-signatures-2
    url: https://raw.githubusercontent.com/ente-io/ente/69a4ecda173c9df7ea0d1f79061e89fc4c01671e/web/apps/cast/src/services/pair.ts
    title: Ente Cast receiver pairing source
    published: null
    accessed: 2026-12-11
    quote: return openCastPayload(receiver, encryptedCastData);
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
      - search-signatures-1
      - search-signatures-2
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
      - role: peer
        capability: signatures
        status: not-applicable
        note: The Cast pairing flow coordinates via a PIN and opens a sealed payload using the receiver’s keys. The documented pairing flow has no separate digital signature. This applies to Cast pairing. HTTPS transport and other Ente flows have separate authentication.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-signatures-1
          - search-signatures-2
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
