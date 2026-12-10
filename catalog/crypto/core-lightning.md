---
schema_version: 3
description: Core Lightning implements a full node for the Bitcoin Lightning Network.
description_source: https://github.com/ElementsProject/lightning
latest_known_version: v26.06.10
latest_known_version_source: https://github.com/ElementsProject/lightning/releases/tag/v26.06.10
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: core-lightning
name: Core Lightning
kind: software
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: secp256k1 ECDH (Noise XK)
  note: Lightning peer handshake.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/ElementsProject/lightning/v26.06.10/connectd/handshake.c
      title: handshake.c
      published: null
      accessed: 2026-12-10
      quote: Noise_XK_secp256k1_ChaChaPoly_SHA256
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: Bitcoin and Lightning software signing in the reviewed implementation.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/ElementsProject/lightning/v26.06.10/bitcoin/signature.c
      title: signature.c
      published: null
      accessed: 2026-12-10
      quote: secp256k1_ecdsa_sign(secp256k1_ctx,
summary: Bitcoin and Lightning software signing in the reviewed implementation. Lightning peer handshake.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/ElementsProject/lightning
---

Bitcoin and Lightning software signing in the reviewed implementation. Lightning peer handshake.

[Source repository](https://github.com/ElementsProject/lightning) · [License](https://raw.githubusercontent.com/ElementsProject/lightning/v26.06.10/LICENSE) (MIT for the core; per-module licenses under ccan/) · [Release v26.06.10](https://github.com/ElementsProject/lightning/releases/tag/v26.06.10)
