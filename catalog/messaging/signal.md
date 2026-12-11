---
schema_version: 3
description: Signal is an application for private messages and calls.
description_source: https://signal.org/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "signal"
name: "Signal Messenger"
kind: "app"
ecosystem: "messaging"
vendor: "Signal"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "PQXDH (X25519 + CRYSTALS-Kyber); Triple Ratchet (SPQR with ML-KEM-768)"
  note: "One-to-one message sessions use PQXDH with compatible clients. Both accounts need PQXDH support on every device, including the registered primary phone and linked devices. SPQR adds ongoing rekeying when both endpoints negotiate it."
  sources:
    - url: "https://signal.org/blog/pqxdh/"
      title: "Quantum Resistance and the Signal Protocol"
      published: "2023-09-19"
      accessed: "2026-12-03"
      quote: "in use for chats initiated after both sides of the chat are using the latest Signal software."
    - url: "https://support.signal.org/hc/en-us/articles/8997185514138-Re-connect-your-primary-device-to-continue-using-Signal-Desktop"
      title: "Re-connect your primary device to continue using Signal Desktop"
      published: null
      accessed: "2026-12-03"
      quote: "For your Signal account to support PQXDH, all of the individual devices linked to your account must support PQXDH."
    - url: "https://signal.org/blog/spqr/"
      title: "Signal Protocol and Post-Quantum Ratchets"
      published: "2025-10-02"
      accessed: "2026-12-03"
      quote: "After that first back-and-forth, SPQR is locked in and used for the remainder of the session."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "XEdDSA (Curve25519)"
  note: "PQXDH signs prekeys with the classical identity key. Mutual authentication also relies on elliptic-curve Diffie-Hellman."
  sources:
    - url: "https://signal.org/docs/specifications/pqxdh/"
      title: "The PQXDH Key Agreement Protocol"
      published: null
      accessed: "2026-12-03"
      quote: "Authentication in PQXDH is not quantum-secure."
summary: "Signal uses PQXDH for compatible one-to-one message sessions. SPQR adds ongoing rekeying when negotiated."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "signal.org"
statements:
  - url: "https://signal.org/blog/spqr/"
    title: "Signal Protocol and Post-Quantum Ratchets"
    publisher: "Signal"
    published: "2025-10-02"
    accessed: "2026-12-03"
    kind: "announcement"
    quote: "Signal is rolling out a new version of the Signal Protocol with the Triple Ratchet."
headline_scope: peer-chat
scope_sources:
  - id: pqxdh-rollout
    url: https://signal.org/blog/pqxdh/
    title: Quantum Resistance and the Signal Protocol
    quote: in use for chats initiated after both sides of the chat are using the latest Signal software.
    published: 2023-09-19
    accessed: 2026-12-03
  - id: pqxdh-authentication
    url: https://signal.org/docs/specifications/pqxdh/#authentication
    title: Signal · PQXDH authentication
    quote: Authentication in PQXDH is not quantum-secure.
    published: null
    accessed: 2026-12-03
scopes:
  - id: peer-chat
    label: One-to-one chat
    operation: peer-session
    plane: data
    applies_when: Both sides use Signal clients that support PQXDH.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - pqxdh-rollout
    claims:
      - role: peer
        capability: key_exchange
        status: pq-default
        basis: primary
        source_refs:
          - pqxdh-rollout
        note: Compatible Signal devices use PQXDH to establish new one-to-one sessions.
        since_version: null
        algorithm: PQXDH (X25519 + CRYSTALS-Kyber); Triple Ratchet (SPQR with ML-KEM-768)
      - role: peer
        capability: signatures
        status: not-pq
        basis: primary
        source_refs:
          - pqxdh-authentication
        note: The PQXDH authentication step still relies on classical public keys.
        since_version: null
        algorithm: XEdDSA (Curve25519)
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
dependencies:
  - target: standard/x25519
    constraint: Classical component of the PQXDH initial session exchange.
    usage: possible
    basis: declared
    relationship: component
    scope: Classical component of the PQXDH initial session exchange.
    source: https://signal.org/blog/pqxdh/
---

Signal uses PQXDH for compatible one-to-one message sessions. SPQR adds ongoing rekeying when negotiated.

Update the primary phone and every linked device on both accounts. Signal documents rollout by client compatibility without a shared numeric minimum across Android, iOS, and Desktop. The SPQR announcement describes negotiation on new sessions and a planned upgrade for older sessions. Coverage here is for one-to-one messages. Group messaging, calls, backups, and transport TLS are outside this assessment.

## Official statements

- [Signal Protocol and Post-Quantum Ratchets](<https://signal.org/blog/spqr/>) · 2025-10-02
