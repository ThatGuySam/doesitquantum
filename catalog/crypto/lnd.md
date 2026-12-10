---
schema_version: 3
description: LND implements a node and wallet for the Bitcoin Lightning Network.
description_source: https://github.com/lightningnetwork/lnd
latest_known_version: v0.21.8-beta
latest_known_version_source: https://github.com/lightningnetwork/lnd/releases/tag/v0.21.8-beta
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: lnd
name: LND
kind: software
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: secp256k1 ECDH (Brontide Noise XK)
  note: Lightning peer transport uses Brontide.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/lightningnetwork/lnd/v0.21.8-beta/brontide/noise.go
      title: noise.go
      published: null
      accessed: 2026-12-10
      quote: Noise_XK_secp256k1_ChaChaPoly_SHA256
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA and Schnorr
  note: Software signing in LND’s Bitcoin key ring.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/lightningnetwork/lnd/v0.21.8-beta/keychain/btcwallet.go
      title: btcwallet.go
      published: null
      accessed: 2026-12-10
      quote: return ecdsa.Sign(privKey, digest), nil
    - url: https://raw.githubusercontent.com/lightningnetwork/lnd/v0.21.8-beta/keychain/btcwallet.go
      title: btcwallet.go
      published: null
      accessed: 2026-12-10
      quote: SignMessageSchnorr uses the Schnorr signature algorithm
summary: Software signing in LND’s Bitcoin key ring. Lightning peer transport uses Brontide.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/lightningnetwork/lnd
---

Software signing in LND’s Bitcoin key ring. Lightning peer transport uses Brontide.

[Source repository](https://github.com/lightningnetwork/lnd) · [License](https://raw.githubusercontent.com/lightningnetwork/lnd/v0.21.8-beta/LICENSE) (MIT) · [Release v0.21.8-beta](https://github.com/lightningnetwork/lnd/releases/tag/v0.21.8-beta)
