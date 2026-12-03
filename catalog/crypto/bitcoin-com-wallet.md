---
schema_version: 1
id: "bitcoin-com-wallet"
name: "Bitcoin.com Wallet"
kind: "app"
ecosystem: "crypto"
vendor: "Bitcoin.com"
parent: null
uses_public_key_crypto: "yes"
summary: "Bitcoin.com Wallet follows the network's signing rules. The documented ordinary Bitcoin spending path uses Bitcoin signatures."
last_verified: "2026-12-03"
confidence: "primary"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The wallet-to-server key exchange used in production is unverified."
  sources: []
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA (secp256k1)"
  note: "The rating covers ordinary Bitcoin spending from the app. Other supported chains have their own signing rules."
  sources:
    - url: "https://support.bitcoin.com/en/articles/3542831-sending-bitcoin-btc"
      title: "Bitcoin.com: Sending Bitcoin (BTC)"
      published: null
      accessed: "2026-12-03"
      quote: "Step-by-step instructions for sending BTC with the Bitcoin.com Wallet app"
    - url: "https://bips.dev/340/"
      title: "BIP 340: Schnorr Signatures for secp256k1"
      published: "2020-01-19"
      accessed: "2026-12-03"
      quote: "Bitcoin has traditionally used ECDSA signatures over the secp256k1 curve with SHA256 hashes for authenticating transactions."
---

# Bitcoin.com Wallet

Bitcoin.com Wallet follows the network's signing rules. The documented ordinary Bitcoin spending path uses Bitcoin signatures.

Network entries for the signing paths covered here.

- [Bitcoin](./bitcoin.md)
