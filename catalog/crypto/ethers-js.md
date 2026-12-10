---
schema_version: 3
description: ethers.js is a JavaScript library for Ethereum wallets and applications.
description_source: https://github.com/ethers-io/ethers.js
latest_known_version: 6.17.0
latest_known_version_source: https://registry.npmjs.org/ethers/latest
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: ethers-js
name: ethers.js
kind: package
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: secp256k1 ECDH
  note: The library explicitly derives a shared secret through SigningKey. Provider TLS is out of this scope.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/ethers-io/ethers.js/v6.17.0/src.ts/crypto/signing-key.ts
      title: signing-key.ts
      published: null
      accessed: 2026-12-10
      quote: secp256k1.getSharedSecret(
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: The SigningKey and BaseWallet software signing paths.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/ethers-io/ethers.js/v6.17.0/src.ts/crypto/signing-key.ts
      title: signing-key.ts
      published: null
      accessed: 2026-12-10
      quote: const sig = secp256k1.sign(
    - url: https://raw.githubusercontent.com/ethers-io/ethers.js/v6.17.0/src.ts/wallet/base-wallet.ts
      title: base-wallet.ts
      published: null
      accessed: 2026-12-10
      quote: btx.signature = this.signingKey.sign(btx.unsignedHash);
summary: The SigningKey and BaseWallet software signing paths. The library explicitly derives a shared secret through SigningKey. Provider TLS is out of this scope.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/ethers-io/ethers.js
---

The SigningKey and BaseWallet software signing paths. The library explicitly derives a shared secret through SigningKey. Provider TLS is out of this scope.

[Source repository](https://github.com/ethers-io/ethers.js) · [License](https://raw.githubusercontent.com/ethers-io/ethers.js/v6.17.0/LICENSE.md) (MIT) · [Release 6.17.0](https://registry.npmjs.org/ethers/latest)
