---
schema_version: 3
description: MetaMask is a wallet for managing blockchain accounts and signing transactions.
description_source: https://support.metamask.com/configure/transactions/what-is-a-signature-in-metamask/
latest_known_version: v13.60.0
latest_known_version_source: https://api.github.com/repos/MetaMask/metamask-extension/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "metamask"
name: "MetaMask"
kind: "app"
ecosystem: "crypto"
vendor: "Consensys"
parent: null
uses_public_key_crypto: "yes"
summary: "MetaMask uses the network's signing rules. Ordinary Ethereum accounts use secp256k1 ECDSA."
last_verified: 2026-12-11
confidence: "primary"
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: MetaMask describes signing transactions and messages with the account private key. The local signing operation has no key exchange. The production wallet-to-RPC TLS group configuration remains unverified.
  sources:
    - url: https://support.metamask.io/configure/transactions/what-is-a-signature-in-metamask
      title: MetaMask — What is a signature in MetaMask?
      published: null
      accessed: 2026-12-11
      quote: You use your private key to sign the message, applying your digital signature.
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
headline_scope: wallet-signing
scope_sources:
  - url: https://support.metamask.com/configure/transactions/what-is-a-signature-in-metamask/
    title: "MetaMask: What is a signature?"
    published: null
    accessed: 2026-12-03
    quote: Signatures involve using MetaMask to verify that you are the originator of a transaction or message.
    id: signatures-1
  - url: https://ethereum.org/roadmap/security/quantum-resistance/
    title: Post-quantum cryptography on Ethereum
    published: null
    accessed: 2026-12-03
    quote: Every standard Ethereum account (externally owned account, or EOA) uses ECDSA on the secp256k1 curve to sign transactions.
    id: signatures-2
  - id: search-key-exchange-1
    url: https://support.metamask.io/configure/transactions/what-is-a-signature-in-metamask
    title: MetaMask — What is a signature in MetaMask?
    published: null
    accessed: 2026-12-11
    quote: You use your private key to sign the message, applying your digital signature.
scopes:
  - id: wallet-signing
    label: MetaMask Ethereum account signing
    operation: wallet-signing
    plane: at-rest
    applies_when: Signing the named blockchain transaction with the wallet’s ordinary account or spending key. Device identity, backups and network connections are separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-2
      - search-key-exchange-1
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: This covers Ethereum externally owned account transactions signed by MetaMask. Snaps and other supported account types have their own authorization paths.
        basis: primary
        since_version: null
        algorithm: ECDSA (secp256k1)
        source_refs:
          - signatures-1
          - signatures-2
      - role: local
        capability: key_exchange
        status: not-applicable
        note: The operation applies a signature with the account private key. RPC transport is separate.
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

# MetaMask

MetaMask uses the network's signing rules. Ordinary Ethereum accounts use secp256k1 ECDSA.

Network entries for the signing paths covered here.

- [Ethereum](./ethereum.md)
