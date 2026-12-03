---
schema_version: 1
id: "cellframe"
name: "Cellframe"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Cellframe documents CRYSTALS-Dilithium as its default digital signature scheme."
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
  algorithm: "CRYSTALS-Dilithium"
  note: "Cellframe's whitepaper names the pre-standardization scheme as its default. Its FAQ also documents an implementation of Falcon. This row covers the network's documented signing default."
  sources:
    - url: "https://cellframe.net/white-paper/"
      title: "Cellframe whitepaper: Encryption with PQ algorithms"
      published: null
      accessed: "2026-12-03"
      quote: "By default we use the CRYSTALS-Dilithium digital signature."
    - url: "https://cellframe.net/faq/"
      title: "Cellframe FAQ: quantum resistance"
      published: null
      accessed: "2026-12-03"
      quote: "Cellframe has already implemented two algorithms selected by NIST - CRYSTALS-Dilithium and Falcon."
---

# Cellframe

Cellframe documents CRYSTALS-Dilithium as its default digital signature scheme.
