---
schema_version: 1
id: "metamask"
name: "MetaMask"
kind: "app"
ecosystem: "crypto"
vendor: "Consensys"
parent: null
uses_public_key_crypto: "yes"
summary: "MetaMask uses the network's signing rules. Ordinary Ethereum accounts use secp256k1 ECDSA."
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
  note: "This covers Ethereum externally owned account transactions signed by MetaMask. Snaps and other supported account types have their own authorization paths."
  sources:
    - url: "https://support.metamask.com/configure/transactions/what-is-a-signature-in-metamask/"
      title: "MetaMask: What is a signature?"
      published: null
      accessed: "2026-12-03"
      quote: "Signatures involve using MetaMask to verify that you are the originator of a transaction or message."
    - url: "https://ethereum.org/roadmap/security/quantum-resistance/"
      title: "Post-quantum cryptography on Ethereum"
      published: null
      accessed: "2026-12-03"
      quote: "Every standard Ethereum account (externally owned account, or EOA) uses ECDSA on the secp256k1 curve to sign transactions."
---

# MetaMask

MetaMask uses the network's signing rules. Ordinary Ethereum accounts use secp256k1 ECDSA.

Network entries for the signing paths covered here.

- [Ethereum](./ethereum.md)
