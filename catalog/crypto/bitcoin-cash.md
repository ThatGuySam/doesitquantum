---
schema_version: 3
description: Bitcoin Cash is a proof-of-work blockchain that forked from Bitcoin.
description_source: https://github.com/bitcoin-cash-node/bitcoin-cash-node
latest_known_version: v29.2.0
latest_known_version_source: https://github.com/bitcoin-cash-node/bitcoin-cash-node/releases/tag/v29.2.0
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: bitcoin-cash
name: Bitcoin Cash
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-applicable
  algorithm: null
  note: Bitcoin Cash Node v29.2.0 uses cleartext message framing for its ordinary peer socket. That path has no session key agreement. RPC and tunnels are separate.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/bitcoin-cash-node/bitcoin-cash-node/v29.2.0/src/net.cpp
      title: Bitcoin Cash Node peer framing
      published: null
      accessed: 2026-12-10
      quote: msg.data_source.CalculateCheckSum()
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA and BCH Schnorr
  note: Bitcoin Cash Node verifies both transaction signature forms. BCH Schnorr is distinct from Taproot’s BIP340 format.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/bitcoin-cash-node/bitcoin-cash-node/v29.2.0/src/pubkey.cpp
      title: pubkey.cpp
      published: null
      accessed: 2026-12-10
      quote: secp256k1_ecdsa_verify(secp256k1_context_verify
    - url: https://raw.githubusercontent.com/bitcoin-cash-node/bitcoin-cash-node/v29.2.0/src/pubkey.cpp
      title: pubkey.cpp
      published: null
      accessed: 2026-12-10
      quote: bool CPubKey::VerifySchnorr
summary: Bitcoin Cash Node verifies both transaction signature forms. BCH Schnorr is distinct from Taproot’s BIP340 format. Bitcoin Cash Node v29.2.0 uses cleartext message framing for its ordinary peer socket. That path has no session key agreement. RPC and tunnels are separate.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/bitcoin-cash-node/bitcoin-cash-node
---

Bitcoin Cash Node verifies both transaction signature forms. BCH Schnorr is distinct from Taproot’s BIP340 format. Bitcoin Cash Node v29.2.0 uses cleartext message framing for its ordinary peer socket. That path has no session key agreement. RPC and tunnels are separate.

[Source repository](https://github.com/bitcoin-cash-node/bitcoin-cash-node) · [License](https://raw.githubusercontent.com/bitcoin-cash-node/bitcoin-cash-node/v29.2.0/COPYING) (MIT) · [Release v29.2.0](https://github.com/bitcoin-cash-node/bitcoin-cash-node/releases/tag/v29.2.0)
