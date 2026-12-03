---
schema_version: 1
id: "bitcoin-core"
name: "Bitcoin Core"
kind: "software"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "Bitcoin Core implements Bitcoin transaction signatures and the BIP 324 peer transport."
last_verified: "2026-12-03"
confidence: "primary"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: "ECDH (secp256k1)"
  note: "The v2 peer transport uses ephemeral secp256k1 ECDH on connections that negotiate v2. Bitcoin Core enabled v2 by default in 27.0."
  sources:
    - url: "https://bitcoincore.org/en/releases/27.0/"
      title: "Bitcoin Core 27.0 release notes"
      published: "2024-04-16"
      accessed: "2026-12-03"
      quote: "BIP324 v2 transport is now enabled by default."
    - url: "https://bips.dev/324/#shared-secret-derivation"
      title: "BIP 324: Version 2 P2P Encrypted Transport Protocol"
      published: "2019-03-08"
      accessed: "2026-12-03"
      quote: "the initiator generates an ephemeral secp256k1 keypair"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA and BIP 340 Schnorr (secp256k1)"
  note: "Bitcoin Core signs Bitcoin transactions through its wallet and verifies them as a node. It uses libsecp256k1 for ECDSA and Schnorr."
  sources:
    - url: "https://raw.githubusercontent.com/bitcoin/bitcoin/master/src/key.cpp"
      title: "Bitcoin Core: wallet key signing implementation"
      published: null
      accessed: "2026-12-03"
      quote: "int ret = secp256k1_ecdsa_sign("
    - url: "https://bitcoincore.org/en/releases/22.0/"
      title: "Bitcoin Core 22.0 release notes"
      published: "2021-09-13"
      accessed: "2026-12-03"
      quote: "Basic Taproot signing support for descriptor wallets"
---

# Bitcoin Core

Bitcoin Core implements Bitcoin transaction signatures and the BIP 324 peer transport.

- [Bitcoin network entry](./bitcoin.md)
