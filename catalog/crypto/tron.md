---
schema_version: 1
id: "tron"
name: "TRON"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "TRON authorizes transactions with secp256k1 ECDSA."
last_verified: "2026-12-03"
confidence: "primary"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This field covers the ledger itself. Peer transport is outside the rating."
  sources: []
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA (secp256k1)"
  note: "TRON's documentation describes the same signature scheme for ordinary single-signature and weighted multisignature accounts."
  sources:
    - url: "https://developers.tron.network/docs/transaction-signature-validation"
      title: "TRON: Signature validation"
      published: null
      accessed: "2026-12-03"
      quote: "TRON uses ECDSA over the secp256k1 curve"
---

# TRON

TRON authorizes transactions with secp256k1 ECDSA.
