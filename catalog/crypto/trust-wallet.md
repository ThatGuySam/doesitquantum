---
schema_version: 3
description: Trust Wallet is a cryptocurrency wallet for managing assets on multiple blockchains.
description_source: https://github.com/trustwallet/wallet-core
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "trust-wallet"
name: "Trust Wallet"
kind: "app"
ecosystem: "crypto"
vendor: "Trust Wallet"
parent: null
uses_public_key_crypto: "yes"
summary: "Trust Wallet follows the signing rules of each supported network. Ordinary Ethereum and Solana transactions use ECDSA and Ed25519 respectively."
last_verified: 2026-12-11
confidence: "primary"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: Trust Wallet’s Wallet Core documentation states that Wallet Core signs transactions and leaves network communication to the caller. This establishes no key exchange for the local Wallet Core signing operation. The Trust Wallet app’s production node/API transport groups are still unverified.
  sources:
    - url: https://raw.githubusercontent.com/trustwallet/tw-agent-skills/main/skills/sdk/references/wallet-core.md
      title: Trust Wallet — Wallet Core SDK reference
      published: null
      accessed: 2026-12-11
      quote: Wallet Core does not connect to nodes, check balances, or broadcast transactions.
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA (secp256k1) and Ed25519"
  note: "Trust Wallet uses Wallet Core. The rating covers ordinary Ethereum and Solana account transactions. Chain-specific account types and Wallet Core capabilities vary."
  sources:
    - url: "https://github.com/trustwallet/wallet-core"
      title: "Trust Wallet Core: README"
      published: null
      accessed: "2026-12-03"
      quote: "Trust Wallet products leverage wallet core"
    - url: "https://raw.githubusercontent.com/trustwallet/wallet-core/master/registry.json"
      title: "Trust Wallet Core: network and curve registry"
      published: null
      accessed: "2026-12-03"
      quote: "\"curve\": \"secp256k1\""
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
  - url: https://github.com/trustwallet/wallet-core
    title: "Trust Wallet Core: README"
    published: null
    accessed: 2026-12-03
    quote: Trust Wallet products leverage wallet core
    id: signatures-1
  - url: https://raw.githubusercontent.com/trustwallet/wallet-core/master/registry.json
    title: "Trust Wallet Core: network and curve registry"
    published: null
    accessed: 2026-12-03
    quote: '"curve": "secp256k1"'
    id: signatures-2
  - url: https://ethereum.org/roadmap/security/quantum-resistance/
    title: Post-quantum cryptography on Ethereum
    published: null
    accessed: 2026-12-03
    quote: Every standard Ethereum account (externally owned account, or EOA) uses ECDSA on the secp256k1 curve to sign transactions.
    id: signatures-3
  - url: https://solana.com/developers/docs/core/transactions/transaction-structure#signatures
    title: Solana transaction structure
    published: null
    accessed: 2026-12-03
    quote: is a 64-byte Ed25519 signature of the serialized
    id: signatures-4
  - id: search-key-exchange-1
    url: https://raw.githubusercontent.com/trustwallet/tw-agent-skills/main/skills/sdk/references/wallet-core.md
    title: Trust Wallet — Wallet Core SDK reference
    published: null
    accessed: 2026-12-11
    quote: Wallet Core does not connect to nodes, check balances, or broadcast transactions.
scopes:
  - id: wallet-signing
    label: Trust Wallet Ethereum and Solana transaction signing
    operation: wallet-signing
    plane: at-rest
    applies_when: Signing the named blockchain transaction with the wallet’s ordinary account or spending key. Device identity, backups and network connections are separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-2
      - signatures-3
      - signatures-4
      - search-key-exchange-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: Trust Wallet uses Wallet Core. The rating covers ordinary Ethereum and Solana account transactions. Chain-specific account types and Wallet Core capabilities vary.
        basis: primary
        since_version: null
        algorithm: ECDSA (secp256k1) and Ed25519
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-3
          - signatures-4
      - role: local
        capability: key_exchange
        status: not-applicable
        note: Wallet Core performs transaction signing without connecting to a node.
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

# Trust Wallet

Trust Wallet follows the signing rules of each supported network. Ordinary Ethereum and Solana transactions use ECDSA and Ed25519 respectively.

Network entries for the signing paths covered here.

- [Ethereum](./ethereum.md)
- [Solana](./solana.md)
