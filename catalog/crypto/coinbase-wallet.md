---
schema_version: 3
description: Coinbase Wallet is a self-custody wallet for assets and transactions on blockchains.
description_source: https://wallet.coinbase.com/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "coinbase-wallet"
name: "Coinbase Wallet"
kind: "app"
ecosystem: "crypto"
vendor: "Coinbase"
parent: null
uses_public_key_crypto: "yes"
summary: "Coinbase Wallet uses network-specific signatures for key-based accounts and supports P-256 passkeys for its smart wallet."
last_verified: 2026-12-11
confidence: "primary"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: Coinbase’s smart-wallet source describes signature verification for user operations, including passkey owners. That establishes no exchange for the local signing operation. The shipped Coinbase Wallet app’s backend/RPC connection groups remain unverified.
  sources:
    - url: https://github.com/coinbase/smart-wallet
      title: Coinbase Smart Wallet — owners
      published: null
      accessed: 2026-12-11
      quote: Owner index identifies the owner who signed the user operation.
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA (secp256k1 and P-256) and Ed25519"
  note: "The mobile app, previously branded Base App, documents distinct mnemonic, email or social login, and passkey wallet modes. The smart wallet supports P-256 passkeys or Ethereum address owners. Ordinary Ethereum and Solana account signatures follow each network's rules."
  sources:
    - url: "https://wallet.coinbase.com/"
      title: "Coinbase Wallet: current product name"
      published: null
      accessed: "2026-12-03"
      quote: "Base App is now Coinbase Wallet."
    - url: "https://help.coinbase.com/en/wallet/getting-started/what-types-of-crypto-does-wallet-support"
      title: "Coinbase Wallet: Supported assets and networks"
      published: null
      accessed: "2026-12-03"
      quote: "The mobile app also supports Bitcoin when your active wallet is a CDP or mnemonic wallet."
    - url: "https://github.com/coinbase/smart-wallet#owners"
      title: "Coinbase smart wallet: Owners"
      published: null
      accessed: "2026-12-03"
      quote: "to allow both Ethereum address owners and passkey (Secp256r1) public key owners."
    - url: "https://ethereum.org/roadmap/security/quantum-resistance/"
      title: "Post-quantum cryptography on Ethereum"
      published: null
      accessed: "2026-12-03"
      quote: "Every standard Ethereum account (externally owned account, or EOA) uses ECDSA on the secp256k1 curve to sign transactions."
    - url: "https://solana.com/developers/docs/core/transactions/transaction-structure#signatures"
      title: "Solana transaction structure"
      published: null
      accessed: "2026-12-03"
      quote: "is a 64-byte Ed25519 signature of the serialized"
headline_scope: wallet-signing
scope_sources:
  - url: https://wallet.coinbase.com/
    title: "Coinbase Wallet: current product name"
    published: null
    accessed: 2026-12-03
    quote: Base App is now Coinbase Wallet.
    id: signatures-1
  - url: https://ethereum.org/roadmap/security/quantum-resistance/
    title: Post-quantum cryptography on Ethereum
    published: null
    accessed: 2026-12-03
    quote: Every standard Ethereum account (externally owned account, or EOA) uses ECDSA on the secp256k1 curve to sign transactions.
    id: signatures-4
  - id: search-key-exchange-1
    url: https://github.com/coinbase/smart-wallet
    title: Coinbase Smart Wallet — owners
    published: null
    accessed: 2026-12-11
    quote: Owner index identifies the owner who signed the user operation.
scopes:
  - id: wallet-signing
    label: Coinbase Wallet Ethereum account signing
    operation: wallet-signing
    plane: at-rest
    applies_when: Signing the named blockchain transaction with the wallet’s ordinary account or spending key. Device identity, backups and network connections are separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-4
      - search-key-exchange-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: The mobile app, previously branded Base App, documents distinct mnemonic, email or social login, and passkey wallet modes. The smart wallet supports P-256 passkeys or Ethereum address owners. Ordinary Ethereum and Solana account signatures follow each network's rules.
        basis: primary
        since_version: null
        algorithm: ECDSA (secp256k1 and P-256) and Ed25519
        source_refs:
          - signatures-1
          - signatures-4
      - role: local
        capability: key_exchange
        status: not-applicable
        note: The local signing operation uses the wallet owner’s signature. RPC transport is separate.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Coinbase Wallet

Coinbase Wallet uses network-specific signatures for key-based accounts and supports P-256 passkeys for its smart wallet.

Network entries for the signing paths covered here.

- [Bitcoin](./bitcoin.md)
- [Ethereum](./ethereum.md)
- [Solana](./solana.md)
