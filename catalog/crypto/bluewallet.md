---
schema_version: 3
description: BlueWallet is a Bitcoin wallet for phones and desktop systems.
description_source: https://github.com/BlueWallet/BlueWallet
latest_known_version: v8.0.4
latest_known_version_source: https://github.com/BlueWallet/BlueWallet/releases/tag/v8.0.4
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: bluewallet
name: BlueWallet
kind: app
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: unknown
  algorithm: null
  note: Electrum server connections can use TLS. The negotiated key-exchange groups depend on the runtime and peer.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/BlueWallet/BlueWallet/v8.0.4/blue_modules/BlueElectrum.ts
      title: BlueElectrum.ts
      published: null
      accessed: 2026-12-10
      quote: const tls = require('tls');
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA and Taproot Schnorr
  note: Software Bitcoin transaction signing, including Taproot where supported by the selected wallet type.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/BlueWallet/BlueWallet/v8.0.4/class/wallets/abstract-hd-electrum-wallet.ts
      title: abstract-hd-electrum-wallet.ts
      published: null
      accessed: 2026-12-10
      quote: psbt.signInput(cc, keypairs[cc]);
    - url: https://raw.githubusercontent.com/BlueWallet/BlueWallet/v8.0.4/class/wallets/hd-taproot-wallet.ts
      title: hd-taproot-wallet.ts
      published: null
      accessed: 2026-12-10
      quote: p2tr
summary: Software Bitcoin transaction signing, including Taproot where supported by the selected wallet type. Electrum server connections can use TLS. The negotiated key-exchange groups depend on the runtime and peer.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/BlueWallet/BlueWallet
---

Software Bitcoin transaction signing, including Taproot where supported by the selected wallet type. Electrum server connections can use TLS. The negotiated key-exchange groups depend on the runtime and peer.

[Source repository](https://github.com/BlueWallet/BlueWallet) · [License](https://raw.githubusercontent.com/BlueWallet/BlueWallet/v8.0.4/LICENSE) (MIT) · [Release v8.0.4](https://github.com/BlueWallet/BlueWallet/releases/tag/v8.0.4)
