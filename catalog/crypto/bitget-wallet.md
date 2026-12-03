---
schema_version: 1
id: "bitget-wallet"
name: "Bitget Wallet"
kind: "app"
ecosystem: "crypto"
vendor: "Bitget Wallet"
parent: null
uses_public_key_crypto: "yes"
summary: "Bitget Wallet follows the chosen network's signing rules. Its ordinary Ethereum account path uses secp256k1 ECDSA."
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
  note: "This covers the documented EVM wallet path for ordinary Ethereum accounts. Bitget documents separate key management for seed-phrase and social-login accounts."
  sources:
    - url: "https://web3.bitget.com/en/academy/how-to-find-your-evm-address"
      title: "Bitget Wallet: EVM wallet signing"
      published: null
      accessed: "2026-12-03"
      quote: "When you send crypto, your wallet uses the credentials associated with your wallet to authorize the transaction."
    - url: "https://ethereum.org/roadmap/security/quantum-resistance/"
      title: "Post-quantum cryptography on Ethereum"
      published: null
      accessed: "2026-12-03"
      quote: "Every standard Ethereum account (externally owned account, or EOA) uses ECDSA on the secp256k1 curve to sign transactions."
---

# Bitget Wallet

Bitget Wallet follows the chosen network's signing rules. Its ordinary Ethereum account path uses secp256k1 ECDSA.

Network entries for the signing paths covered here.

- [Ethereum](./ethereum.md)
