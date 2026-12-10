---
schema_version: 3
description: Electrum is a Bitcoin wallet with optional Lightning support.
description_source: https://github.com/spesmilo/electrum
latest_known_version: 4.8.4
latest_known_version_source: https://github.com/spesmilo/electrum/tree/4.8.4
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: electrum
name: Electrum
kind: app
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: secp256k1 ECDH (Lightning Noise XK)
  note: Electrum’s Lightning peer transport. Electrum server TLS is a separate leg.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/spesmilo/electrum/4.8.4/electrum/lntransport.py
      title: lntransport.py
      published: null
      accessed: 2026-12-10
      quote: Noise_XK_secp256k1_ChaChaPoly_SHA256
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: Software signing for the reviewed Bitcoin transaction path. External signers have their own capabilities.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/spesmilo/electrum/4.8.4/electrum/transaction.py
      title: transaction.py
      published: null
      accessed: 2026-12-10
      quote: return pubkey.ecdsa_verify(sig64, msg_hash)
summary: Software signing for the reviewed Bitcoin transaction path. External signers have their own capabilities. Electrum’s Lightning peer transport. Electrum server TLS is a separate leg.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/spesmilo/electrum
---

Software signing for the reviewed Bitcoin transaction path. External signers have their own capabilities. Electrum’s Lightning peer transport. Electrum server TLS is a separate leg.

[Source repository](https://github.com/spesmilo/electrum) · [License](https://raw.githubusercontent.com/spesmilo/electrum/4.8.4/LICENCE) (MIT) · [Release 4.8.4](https://github.com/spesmilo/electrum/tree/4.8.4)
