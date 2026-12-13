---
schema_version: 3
description: WhatsApp is a messaging service for chats and calls.
description_source: https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "whatsapp"
name: "WhatsApp"
kind: "app"
ecosystem: "messaging"
vendor: "Meta"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The October 30, 2026 v10 white paper describes the one-to-one E2EE session secret as a concatenation of classical ECDH outputs."
  sources:
    - url: "https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf"
      title: "WhatsApp Encryption Overview"
      published: "2026-10-30"
      accessed: "2026-12-03"
      quote: "ECDH(Iinitiator, Srecipient) || ECDH(Einitiator, Irecipient) || ECDH(Einitiator, Srecipient) || ECDH(Einitiator, Orecipient)."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The identity key authenticating the signed prekey is Curve25519-based."
  sources:
    - url: "https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf"
      title: "WhatsApp Encryption Overview"
      published: "2026-10-30"
      accessed: "2026-12-03"
      quote: "Identity Key Pair – A long-term Curve25519 key pair"
    - url: "https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf"
      title: "WhatsApp Encryption Overview"
      published: "2026-10-30"
      accessed: "2026-12-03"
      quote: "signed by the Identity Key"
summary: "WhatsApp’s published end-to-end session setup uses classical Curve25519 key agreement only. The October 30, 2026 white paper (version 10) describes no post-quantum key exchange."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: messaging
scope_sources:
  - url: https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf
    title: WhatsApp Encryption Overview
    published: '2026-10-30'
    accessed: '2026-12-03'
    quote: ECDH(Iinitiator, Srecipient) || ECDH(Einitiator, Irecipient) || ECDH(Einitiator, Srecipient) || ECDH(Einitiator, Orecipient).
    id: key-exchange-1
  - url: https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf
    title: WhatsApp Encryption Overview
    published: '2026-10-30'
    accessed: '2026-12-03'
    quote: Identity Key Pair – A long-term Curve25519 key pair
    id: signatures-1
  - url: https://www.whatsapp.com/security/WhatsApp-Security-Whitepaper.pdf
    title: WhatsApp Encryption Overview
    published: '2026-10-30'
    accessed: '2026-12-03'
    quote: signed by the Identity Key
    id: signatures-2
scopes:
  - id: messaging
    label: WhatsApp message-session key agreement
    operation: messaging
    plane: data
    applies_when: The published WhatsApp end-to-end session setup between messaging devices.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
      - signatures-2
    claims:
      - role: peer
        capability: key_exchange
        status: not-pq
        note: The October 30, 2026 v10 white paper describes the one-to-one E2EE session secret as a concatenation of classical ECDH outputs.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: peer
        capability: signatures
        status: not-pq
        note: The identity key authenticating the signed prekey is Curve25519-based.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

WhatsApp’s published end-to-end session setup uses classical Curve25519 key agreement only. The October 30, 2026 white paper (version 10) describes no post-quantum key exchange.

This assessment covers the end-to-end message session described in WhatsApp’s white paper. WhatsApp builds on the Signal Protocol, but its documentation does not describe Signal’s PQXDH or SPQR upgrades. The TLS connection to Meta’s servers is a separate question.
