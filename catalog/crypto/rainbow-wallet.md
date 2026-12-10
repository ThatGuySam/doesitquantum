---
schema_version: 3
description: Rainbow is a software wallet for Ethereum accounts.
description_source: https://github.com/rainbow-me/rainbow
latest_known_version: v2.0.50
latest_known_version_source: https://github.com/rainbow-me/rainbow/releases/tag/v2.0.50
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: rainbow-wallet
name: Rainbow - Ethereum Wallet
kind: app
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  algorithm: null
  note: The app includes WalletConnect. The effective pairing and relay handshake schemes were unresolved.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/rainbow-me/rainbow/v2.0.50/package.json
      title: package.json
      published: null
      accessed: 2026-12-10
      quote: '"@walletconnect/core": "2.17.0"'
signatures:
  status: unknown
  algorithm: secp256k1 ECDSA on the ethers wallet path
  note: The reviewed software code uses ethers wallet signing. Coverage of the app’s other signers and account modes is incomplete.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/rainbow-me/rainbow/v2.0.50/src/helpers/signingWallet.ts
      title: signingWallet.ts
      published: null
      accessed: 2026-12-10
      quote: import { verifyMessage, Wallet } from '@ethersproject/wallet';
    - url: https://raw.githubusercontent.com/ethereum/go-ethereum/v1.17.11/core/types/transaction_signing.go
      title: transaction_signing.go
      published: null
      accessed: 2026-12-10
      quote: using secp256k1
summary: The reviewed software code uses ethers wallet signing. Coverage of the app’s other signers and account modes is incomplete. The app includes WalletConnect. The effective pairing and relay handshake schemes were unresolved.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://github.com/rainbow-me/rainbow
---

The reviewed software code uses ethers wallet signing. Coverage of the app’s other signers and account modes is incomplete. The app includes WalletConnect. The effective pairing and relay handshake schemes were unresolved.

[Source repository](https://github.com/rainbow-me/rainbow) · [License](https://raw.githubusercontent.com/rainbow-me/rainbow/v2.0.50/LICENSE) (GPL-3.0) · [Release v2.0.50](https://github.com/rainbow-me/rainbow/releases/tag/v2.0.50)
