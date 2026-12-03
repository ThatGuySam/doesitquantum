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
  algorithm: "PQXDH"
  note: "PQXDH adds a KEM at setup and the later SPQR adds ongoing rekeying."
  sources:
    - url: "https://signal.org/docs/specifications/pqxdh/"
      title: "Signal >> Specifications >> The PQXDH Key Agreement Protocol"
      published: null
      accessed: "2026-12-03"
      quote: "PQXDH provides post-quantum forward secrecy"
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
summary: "Identify the protocol revision used by the application."
last_verified: "2026-12-03"
confidence: "primary"
---

Identify the protocol revision used by the application.
