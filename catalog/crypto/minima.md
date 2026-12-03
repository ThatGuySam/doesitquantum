---
schema_version: 1
id: "minima"
name: "Minima"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Minima uses a Merkle signature scheme with hash-based Winternitz signatures."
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
  algorithm: "Winternitz one-time signatures with Merkle proofs"
  note: "The level-three keys in the project's tree of keys sign transactions. Intermediate proofs tie those keys back to the root public key."
  sources:
    - url: "https://github.com/minima-global/docs/blob/main/content/docs/learn/keys-signatures.mdx#digital-signature-schemes"
      title: "Minima documentation: Keys and Signatures"
      published: null
      accessed: "2026-12-03"
      quote: "Minima uses the Winternitz One-Time Signature Scheme (WOTSS) as its digital signature scheme"
---

# Minima

Minima uses a Merkle signature scheme with hash-based Winternitz signatures.
