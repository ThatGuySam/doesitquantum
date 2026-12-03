---
schema_version: 1
id: "mochimo"
name: "Mochimo"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Mochimo documents hash-based WOTS+ signatures for transactions from genesis."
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
  algorithm: "WOTS+"
  note: "The project's transaction design uses Winternitz one-time signatures."
  sources:
    - url: "https://mochimo.org/assets/files/mochimo_wp_EN.pdf#page=17"
      title: "Mochimo whitepaper, page 17"
      published: "2026-04-09"
      accessed: "2026-12-03"
      quote: "Every Mochimo transaction is protected by a WOTS+ signature."
---

# Mochimo

Mochimo documents hash-based WOTS+ signatures for transactions from genesis.
