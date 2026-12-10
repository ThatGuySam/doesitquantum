---
schema_version: 3
description: Litecoin is a proof-of-work blockchain for Litecoin payments.
description_source: https://github.com/litecoin-project/litecoin
latest_known_version: v0.21.5.8
latest_known_version_source: https://github.com/litecoin-project/litecoin/releases/tag/v0.21.5.8
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: litecoin
name: Litecoin
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-applicable
  algorithm: null
  note: Litecoin Core v0.21.5.8 uses cleartext message framing for its ordinary peer socket. That path has no session key agreement. RPC and tunnels are separate.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/litecoin-project/litecoin/v0.21.5.8/src/net.cpp
      title: Litecoin Core peer transport selection
      published: null
      accessed: 2026-12-10
      quote: m_serializer = MakeUnique<V1TransportSerializer>(V1TransportSerializer());
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA and Schnorr
  note: The reviewed Litecoin Core script verification paths include both classical forms.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/litecoin-project/litecoin/v0.21.5.8/src/pubkey.cpp
      title: pubkey.cpp
      published: null
      accessed: 2026-12-10
      quote: secp256k1_schnorrsig_verify(secp256k1_context_verify
    - url: https://raw.githubusercontent.com/litecoin-project/litecoin/v0.21.5.8/src/pubkey.cpp
      title: pubkey.cpp
      published: null
      accessed: 2026-12-10
      quote: secp256k1_ecdsa_verify(secp256k1_context_verify
summary: The reviewed Litecoin Core script verification paths include both classical forms. Litecoin Core v0.21.5.8 uses cleartext message framing for its ordinary peer socket. That path has no session key agreement. RPC and tunnels are separate.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/litecoin-project/litecoin
---

The reviewed Litecoin Core script verification paths include both classical forms. Litecoin Core v0.21.5.8 uses cleartext message framing for its ordinary peer socket. That path has no session key agreement. RPC and tunnels are separate.

[Source repository](https://github.com/litecoin-project/litecoin) · [License](https://raw.githubusercontent.com/litecoin-project/litecoin/v0.21.5.8/COPYING) (MIT) · [Release v0.21.5.8](https://github.com/litecoin-project/litecoin/releases/tag/v0.21.5.8)
