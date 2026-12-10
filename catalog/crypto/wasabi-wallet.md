---
schema_version: 3
description: Wasabi Wallet is a desktop Bitcoin wallet with CoinJoin and Silent Payments support.
description_source: https://github.com/WalletWasabi/WalletWasabi
latest_known_version: v2.8.5
latest_known_version_source: https://github.com/WalletWasabi/WalletWasabi/releases/tag/v2.8.5
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: wasabi-wallet
name: Wasabi Wallet
kind: app
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: secp256k1 ECDH
  note: Silent Payments derives a shared secret on secp256k1. Tor transport and HTTPS are separate.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/WalletWasabi/WalletWasabi/v2.8.5/WalletWasabi/Wallets/SilentPayment/SilentPayment.cs
      title: SilentPayment.cs
      published: null
      accessed: 2026-12-10
      quote: Let ecdh_shared_secret = input_hash·a·Bscan
    - url: https://raw.githubusercontent.com/WalletWasabi/WalletWasabi/v2.8.5/WalletWasabi/Wallets/SilentPayment/SilentPayment.cs
      title: SilentPayment.cs
      published: null
      accessed: 2026-12-10
      quote: using NBitcoin.Secp256k1;
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA and Taproot Schnorr
  note: The scoped software wallet signs legacy and Taproot Bitcoin transactions through NBitcoin.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/WalletWasabi/WalletWasabi/v2.8.5/WalletWasabi/WabiSabi/Client/KeyChain.cs
      title: KeyChain.cs
      published: null
      accessed: 2026-12-10
      quote: new SigningOptions(TaprootSigHash.All
    - url: https://raw.githubusercontent.com/WalletWasabi/WalletWasabi/v2.8.5/WalletWasabi/WabiSabi/Client/KeyChain.cs
      title: KeyChain.cs
      published: null
      accessed: 2026-12-10
      quote: public Transaction Sign(Transaction transaction
summary: The scoped software wallet signs legacy and Taproot Bitcoin transactions through NBitcoin. Silent Payments derives a shared secret on secp256k1. Tor transport and HTTPS are separate.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/WalletWasabi/WalletWasabi
---

The scoped software wallet signs legacy and Taproot Bitcoin transactions through NBitcoin. Silent Payments derives a shared secret on secp256k1. Tor transport and HTTPS are separate.

[Source repository](https://github.com/WalletWasabi/WalletWasabi) · [License](https://raw.githubusercontent.com/WalletWasabi/WalletWasabi/v2.8.5/LICENSE.md) (MIT) · [Release v2.8.5](https://github.com/WalletWasabi/WalletWasabi/releases/tag/v2.8.5)
