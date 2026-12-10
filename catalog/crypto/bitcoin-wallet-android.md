---
schema_version: 3
description: Bitcoin Wallet for Android is a mobile wallet that uses simplified payment verification.
description_source: https://github.com/bitcoin-wallet/bitcoin-wallet
latest_known_version: v10.26
latest_known_version_source: https://github.com/bitcoin-wallet/bitcoin-wallet/tree/v10.26
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: bitcoin-wallet-android
name: Bitcoin Wallet for Android
kind: app
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  algorithm: null
  note: The application uses bitcoinj PeerGroup. It has a separate networking dependency and its effective key-establishment modes were unresolved.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/bitcoin-wallet/bitcoin-wallet/v10.26/wallet/src/de/schildbach/wallet/service/BlockchainService.java
      title: BlockchainService.java
      published: null
      accessed: 2026-12-10
      quote: peerGroup = new PeerGroup(Constants.NETWORK_PARAMETERS, blockChain);
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: The on-device Bitcoin wallet delegates signing to its pinned bitcoinj dependency.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/bitcoin-wallet/bitcoin-wallet/v10.26/wallet/build.gradle
      title: build.gradle
      published: null
      accessed: 2026-12-10
      quote: implementation 'org.bitcoinj:bitcoinj-core:0.16.5'
    - url: https://raw.githubusercontent.com/bitcoinj/bitcoinj/v0.16.5/core/src/main/java/org/bitcoinj/core/ECKey.java
      title: ECKey.java
      published: null
      accessed: 2026-12-10
      quote: The parameters of the secp256k1 curve that Bitcoin uses.
summary: The on-device Bitcoin wallet delegates signing to its pinned bitcoinj dependency. The application uses bitcoinj PeerGroup. It has a separate networking dependency and its effective key-establishment modes were unresolved.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/bitcoin-wallet/bitcoin-wallet
---

The on-device Bitcoin wallet delegates signing to its pinned bitcoinj dependency. The application uses bitcoinj PeerGroup. It has a separate networking dependency and its effective key-establishment modes were unresolved.

[Source repository](https://github.com/bitcoin-wallet/bitcoin-wallet) · [License](https://raw.githubusercontent.com/bitcoin-wallet/bitcoin-wallet/v10.26/wallet/COPYING) (GPL-3.0) · [Release v10.26](https://github.com/bitcoin-wallet/bitcoin-wallet/tree/v10.26)
