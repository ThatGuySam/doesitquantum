---
schema_version: 1
id: "bitcoin"
name: "Bitcoin"
kind: "protocol"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Bitcoin uses secp256k1 ECDSA and Taproot Schnorr signatures for transaction spending."
last_verified: "2026-12-03"
confidence: "primary"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "This field covers the ledger itself. Peer transport is outside the rating. The deployed BIP 324 v2 peer transport uses ephemeral secp256k1 ECDH."
  sources:
    - url: "https://bips.dev/324/#shared-secret-derivation"
      title: "BIP 324: Version 2 P2P Encrypted Transport Protocol"
      published: "2019-03-08"
      accessed: "2026-12-03"
      quote: "the initiator generates an ephemeral secp256k1 keypair"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA and BIP 340 Schnorr (secp256k1)"
  note: "Legacy and SegWit v0 spends use ECDSA. Taproot uses Schnorr. BIP 360 (Pay-to-Merkle-Root, assigned December 2024) and BIP 361 (migration and legacy signature sunset, assigned February 2026) were drafts on December 3, 2026. BIP 360 proposes removing the Taproot key path for the new output type. BIP 361 depends on a future post-quantum output type."
  sources:
    - url: "https://bips.dev/340/"
      title: "BIP 340: Schnorr Signatures for secp256k1"
      published: "2020-01-19"
      accessed: "2026-12-03"
      quote: "Bitcoin has traditionally used ECDSA signatures over the secp256k1 curve with SHA256 hashes for authenticating transactions."
    - url: "https://bips.dev/340/#abstract"
      title: "BIP 340: Schnorr signature specification"
      published: null
      accessed: "2026-12-03"
      quote: "Schnorr signatures over the elliptic curve secp256k1"
    - url: "https://bips.dev/360/"
      title: "BIP 360: Pay-to-Merkle-Root (P2MR)"
      published: null
      accessed: "2026-12-03"
      quote: "Status: Draft"
    - url: "https://bips.dev/361/"
      title: "BIP 361: Post Quantum Migration and Legacy Signature Sunset"
      published: null
      accessed: "2026-12-03"
      quote: "Requires: TBD Post Quantum Signature BIP"
---

# Bitcoin

Bitcoin uses secp256k1 ECDSA and Taproot Schnorr signatures for transaction spending.
