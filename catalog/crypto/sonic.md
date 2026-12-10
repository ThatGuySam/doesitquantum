---
schema_version: 3
description: Sonic is an EVM-compatible layer-1 blockchain.
description_source: https://www.soniclabs.com/blog/sonics-road-to-quantum-resistance
latest_known_version: v2.2.8
latest_known_version_source: https://github.com/0xsoniclabs/sonic/releases/tag/v2.2.8
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: This mainnet uses public-key signatures for transaction authorization.
aliases: []
id: sonic
name: Sonic
kind: protocol
ecosystem: crypto
vendor: null
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: not-pq
  algorithm: secp256k1 ECDH in RLPx
  note: The pinned execution fork uses secp256k1 ECDH in its RLPx handshake. RPC TLS and other transport legs are separate.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/0xsoniclabs/go-ethereum/be5ffce032c8/p2p/rlpx/rlpx.go
      title: RLPx shared-secret derivation
      published: null
      accessed: 2026-12-10
      quote: ecies.GenerateKey(rand.Reader, crypto.S256(), nil)
signatures:
  status: not-pq
  algorithm: secp256k1 ECDSA
  note: Sonic’s pinned execution fork uses secp256k1 ECDSA for standard EVM transactions.
  since_version: null
  sources:
    - url: https://raw.githubusercontent.com/0xsoniclabs/go-ethereum/be5ffce032c8/core/types/transaction_signing.go
      title: Sonic-pinned transaction signing
      published: null
      accessed: 2026-12-10
      quote: using secp256k1
summary: Sonic’s pinned execution fork uses secp256k1 ECDSA for standard EVM transactions. The pinned execution fork uses secp256k1 ECDH in its RLPx handshake. RPC TLS and other transport legs are separate.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://github.com/0xsoniclabs/sonic
---

Sonic’s pinned execution fork uses secp256k1 ECDSA for standard EVM transactions. The pinned execution fork uses secp256k1 ECDH in its RLPx handshake. RPC TLS and other transport legs are separate.

## Node release

Sonic Labs publishes v2.2.8 as its latest node release. Its go.mod identifies the execution fork. [Sonic node source](https://github.com/0xsoniclabs/sonic/releases/tag/v2.2.8)

## Post-quantum signatures

Sonic Labs describes a possible migration to lattice-based schemes including Dilithium or Falcon. A deployed activation remains unverified. “replacing the per-event and transaction signatures” [Publisher statement](https://www.soniclabs.com/blog/sonics-road-to-quantum-resistance)
