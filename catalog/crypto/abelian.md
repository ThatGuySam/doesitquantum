---
schema_version: 1
id: "abelian"
name: "Abelian"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Abelian documents lattice-based post-quantum transaction signatures on mainnet."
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
  algorithm: "PQRingCT and PQRingCTX"
  note: "The Abelian network dashboard reports use of post-quantum signatures since the 2022 mainnet launch."
  sources:
    - url: "https://www.pqabelian.io/en"
      title: "Abelian: network cryptography"
      published: null
      accessed: "2026-12-03"
      quote: "Abelian's post-quantum signatures are lattice-based, drawn from the pqringct and pqringctx constructions."
    - url: "https://pqabelian.io/en/dashboard"
      title: "Abelian network dashboard"
      published: null
      accessed: "2026-12-03"
      quote: "running with post-quantum signatures since mainnet launch"
---

# Abelian

Abelian documents lattice-based post-quantum transaction signatures on mainnet.
