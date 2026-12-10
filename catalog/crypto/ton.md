---
schema_version: 3
description: TON is a proof-of-stake blockchain that executes wallet smart contracts.
description_source: https://github.com/ton-blockchain/ton
latest_known_version: v2026.11
latest_known_version_source: https://github.com/ton-blockchain/ton/releases/tag/v2026.11
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: The project performs or delegates public-key cryptographic operations.
aliases: []
id: ton
name: TON
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: X25519 from Ed25519 keys
  note: The tagged TON shared-secret function converts keys for X25519 agreement. This assessment covers that path.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/ton-blockchain/ton/v2026.11/crypto/Ed25519.cpp
      title: Ed25519.cpp
      published: null
      accessed: 2026-12-10
      quote: Ed25519::compute_shared_secret
    - url: https://raw.githubusercontent.com/ton-blockchain/ton/v2026.11/crypto/Ed25519.cpp
      title: Ed25519.cpp
      published: null
      accessed: 2026-12-10
      quote: EVP_PKEY_derive_set_peer(ctx, pkey_public)
signatures:
  status: not-pq
  algorithm: Ed25519
  note: Standard wallet smart contracts use Ed25519 signatures.
  since_version: null
  sources:
    - url: https://docs.ton.org/standard/wallets/how-it-works
      title: how-it-works
      published: null
      accessed: 2026-12-10
      quote: Wallet contracts use the Ed25519 signature scheme.
summary: Standard wallet smart contracts use Ed25519 signatures. The tagged TON shared-secret function converts keys for X25519 agreement. This assessment covers that path.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/ton-blockchain/ton
---

Standard wallet smart contracts use Ed25519 signatures. The tagged TON shared-secret function converts keys for X25519 agreement. This assessment covers that path.

[Source repository](https://github.com/ton-blockchain/ton) · [License](https://raw.githubusercontent.com/ton-blockchain/ton/v2026.11/LICENSE.LGPL) (LGPL-2.0-or-later) · [Release v2026.11](https://github.com/ton-blockchain/ton/releases/tag/v2026.11)
