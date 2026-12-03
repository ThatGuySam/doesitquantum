---
schema_version: 1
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
  algorithm: "PQXDH, then SPQR"
  note: "inherits from: signal-protocol; new compatible sessions receive PQXDH automatically, and SPQR adds continuous rekeying."
  sources:
    - url: "https://signal.org/blog/pqxdh/"
      title: "Signal >> Blog >> Quantum Resistance and the Signal Protocol"
      published: null
      accessed: "2026-12-03"
      quote: "in use for chats initiated after both sides of the chat are using the latest Signal software."
    - url: "https://signal.org/blog/spqr/"
      title: "Signal >> Blog >> Signal Protocol and Post-Quantum Ratchets"
      published: "2025-10-02"
      accessed: "2026-12-03"
      quote: "the introduction of the Sparse Post Quantum Ratchet (SPQR)"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "PQXDH authenticates the identity keys using classical cryptography."
  sources:
    - url: "https://signal.org/docs/specifications/pqxdh/"
      title: "Signal >> Specifications >> The PQXDH Key Agreement Protocol"
      published: null
      accessed: "2026-12-03"
      quote: "hardness of the discrete log problem for mutual authentication"
summary: "Check that both participants use current Signal clients."
last_verified: "2026-12-03"
confidence: "primary"
---

Check that both participants use current Signal clients.
