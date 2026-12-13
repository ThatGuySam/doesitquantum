---
schema_version: 3
description: The Signal Protocol provides encryption for conversations between messaging clients.
description_source: https://signal.org/docs/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "signal-protocol"
name: "Signal protocol"
kind: "protocol"
ecosystem: "messaging"
vendor: "Signal"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "PQXDH; Triple Ratchet with SPQR (ML-KEM Braid)"
  note: "PQXDH adds a post-quantum KEM to initial key agreement. The later Triple Ratchet combines the classical Double Ratchet with SPQR for ongoing hybrid rekeying. Signal’s own implementation, libsignal, has required the SPQR ratchet for new sessions since 0.92.0; see the libsignal entry."
  sources:
    - url: "https://signal.org/docs/specifications/pqxdh/"
      title: "The PQXDH Key Agreement Protocol"
      published: null
      accessed: "2026-12-03"
      quote: "PQXDH provides post-quantum forward secrecy"
    - url: "https://signal.org/docs/specifications/doubleratchet/"
      title: "The Double Ratchet Algorithm, revision 4"
      published: "2025-11-04"
      accessed: "2026-12-03"
      quote: "For hybrid post-quantum security, this protocol is recommended to be the ML-KEM Braid protocol"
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
summary: "PQXDH adds post-quantum protection to the session’s initial key agreement, not to authentication. The later Triple Ratchet adds ongoing hybrid rekeying."
last_verified: "2026-12-09"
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
headline_scope: messaging
scope_sources:
  - url: https://signal.org/docs/specifications/pqxdh/
    title: The PQXDH Key Agreement Protocol
    published: null
    accessed: '2026-12-03'
    quote: PQXDH provides post-quantum forward secrecy
    id: key-exchange-1
  - url: https://signal.org/docs/specifications/pqxdh/
    title: The PQXDH Key Agreement Protocol
    published: null
    accessed: '2026-12-03'
    quote: Authentication in PQXDH is not quantum-secure.
    id: signatures-1
  - url: https://signal.org/docs/specifications/doubleratchet/
    title: The Double Ratchet Algorithm, revision 4
    published: '2025-11-04'
    accessed: '2026-12-03'
    quote: For hybrid post-quantum security, this protocol is recommended to be the ML-KEM Braid protocol
    id: key-exchange-2
scopes:
  - id: messaging
    label: PQXDH initial session establishment
    operation: messaging
    plane: data
    applies_when: The specified PQXDH exchange between compatible device peers. The later ratchet has a separate specification.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: peer
        capability: key_exchange
        status: pq-default
        note: PQXDH adds a post-quantum KEM to initial key agreement. The later Triple Ratchet combines the classical Double Ratchet with SPQR for ongoing hybrid rekeying.
        basis: primary
        since_version: PQXDH
        algorithm: PQXDH; Triple Ratchet with SPQR (ML-KEM Braid)
        source_refs:
          - key-exchange-1
      - role: peer
        capability: signatures
        status: not-pq
        note: PQXDH signs prekeys with the classical identity key. Mutual authentication also relies on elliptic-curve Diffie-Hellman.
        basis: primary
        since_version: null
        algorithm: XEdDSA (Curve25519)
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: triple-ratchet
    label: Triple Ratchet hybrid rekeying
    operation: messaging
    plane: data
    applies_when: A Triple Ratchet implementation using the recommended ML-KEM Braid for ongoing hybrid rekeying.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-2
      - signatures-1
    claims:
      - role: peer
        capability: key_exchange
        status: pq-opt-in
        note: An implementation can select the ML-KEM Braid for the hybrid ratchet described by this specification.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-2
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
    source: https://signal.org/docs/specifications/pqxdh/
---

PQXDH adds post-quantum protection to the session’s initial key agreement, not to authentication. The later Triple Ratchet adds ongoing hybrid rekeying.

This entry describes the upstream protocol revisions. Applications using the Signal Protocol must implement the relevant revision to get its protections.

## Official statements

- [Signal Protocol and Post-Quantum Ratchets](<https://signal.org/blog/spqr/>) · 2025-10-02
