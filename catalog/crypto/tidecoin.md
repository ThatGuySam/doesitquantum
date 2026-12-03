---
schema_version: 1
id: "tidecoin"
name: "Tidecoin"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Tidecoin uses Falcon-512 transaction signatures from genesis."
last_verified: "2026-12-03"
confidence: "primary"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This field covers the ledger itself. Peer transport is outside the rating."
  sources: []
signatures:
  status: "pq-default"
  since_version: null
  algorithm: "Falcon-512"
  note: "Tidecoin dates genesis to December 27, 2020. Its technology page lists Falcon-1024 and three ML-DSA parameter sets as implemented and tested, with mainnet activation pending."
  sources:
    - url: "https://tidecoin.org/technology/falcon"
      title: "Tidecoin: FALCON-512"
      published: null
      accessed: "2026-12-03"
      quote: "Tidecoin has used FALCON-512 as its only signature scheme since genesis block (December 27, 2020)"
    - url: "https://tidecoin.org/technology"
      title: "Tidecoin: Technology"
      published: null
      accessed: "2026-12-03"
      quote: "Tidecoin has four additional signature schemes from NIST's PQC process (Falcon-1024, ML-DSA-44/65/87) already implemented and tested."
---

# Tidecoin

Tidecoin uses Falcon-512 transaction signatures from genesis.
