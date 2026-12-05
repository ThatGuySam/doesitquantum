---
schema_version: 3
description: Bitget Wallet manages accounts and tokens on supported blockchains.
description_source: https://web3.bitget.com/en/academy/how-to-find-your-evm-address
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
headline_scope: wallet-signing
scope_sources:
  - url: https://web3.bitget.com/en/academy/how-to-find-your-evm-address
    title: 'Bitget Wallet: EVM wallet signing'
    published: null
    accessed: '2026-12-03'
    quote: When you send crypto, your wallet uses the credentials associated with your wallet to authorize the transaction.
    id: signatures-1
  - url: https://ethereum.org/roadmap/security/quantum-resistance/
    title: Post-quantum cryptography on Ethereum
    published: null
    accessed: '2026-12-03'
    quote: Every standard Ethereum account (externally owned account, or EOA) uses ECDSA on the secp256k1 curve to sign transactions.
    id: signatures-2
scopes:
  - id: wallet-signing
    label: Bitget Wallet Ethereum account signing
    operation: wallet-signing
    plane: at-rest
    applies_when: Signing the named blockchain transaction with the wallet’s ordinary account or spending key. Device identity, backups and network connections
      are separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-2
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: This covers the documented EVM wallet path for ordinary Ethereum accounts. Bitget documents separate key management for seed-phrase and social-login
          accounts.
        basis: primary
        since_version: null
        algorithm: ECDSA (secp256k1)
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Bitget Wallet

Bitget Wallet follows the chosen network's signing rules. Its ordinary Ethereum account path uses secp256k1 ECDSA.

Network entries for the signing paths covered here.

- [Ethereum](./ethereum.md)
