---
schema_version: 1
id: "signal-protocol"
name: "Signal protocol"
kind: "protocol"
ecosystem: "messaging"
vendor: "Signal"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "PQXDH"
  algorithm: "PQXDH; Triple Ratchet with SPQR (ML-KEM Braid)"
  note: "PQXDH adds a post-quantum KEM to initial key agreement. The later Triple Ratchet combines the classical Double Ratchet with SPQR for ongoing hybrid rekeying."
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
summary: "PQXDH protects session setup. The later Triple Ratchet adds ongoing hybrid rekeying."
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
---

PQXDH protects session setup. The later Triple Ratchet adds ongoing hybrid rekeying.

This entry describes the upstream protocol revisions. Applications using the Signal Protocol must implement the relevant revision to get its protections.

## Official statements

- [Signal Protocol and Post-Quantum Ratchets](<https://signal.org/blog/spqr/>) · 2025-10-02
