---
schema_version: 3
description: libsecp256k1 provides elliptic-curve operations for the secp256k1 curve.
description_source: https://github.com/bitcoin-core/secp256k1
latest_known_version: v0.8.0
latest_known_version_source: https://api.github.com/repos/bitcoin-core/secp256k1/releases/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "libsecp256k1"
name: "libsecp256k1"
kind: "package"
ecosystem: "crypto"
vendor: null
parent: null
uses_public_key_crypto: "yes"
summary: "libsecp256k1 implements secp256k1 ECDSA and offers modules for Schnorr signatures and ECDH."
last_verified: "2026-12-03"
confidence: "primary"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: "ECDH (secp256k1)"
  note: "This is the library's optional ECDH module on secp256k1. Applications decide whether to use it."
  sources:
    - url: "https://github.com/bitcoin-core/secp256k1"
      title: "libsecp256k1: key exchange"
      published: null
      accessed: "2026-12-03"
      quote: "Optional module for ECDH key exchange."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA and BIP 340 Schnorr (secp256k1)"
  note: "The library implements ECDSA and offers an optional module for Bitcoin's BIP 340 Schnorr scheme."
  sources:
    - url: "https://github.com/bitcoin-core/secp256k1"
      title: "libsecp256k1: signing and verification"
      published: null
      accessed: "2026-12-03"
      quote: "secp256k1 ECDSA signing/verification and key generation."
headline_scope: primitive-api
scope_sources:
  - url: https://github.com/bitcoin-core/secp256k1
    title: 'libsecp256k1: key exchange'
    published: null
    accessed: '2026-12-03'
    quote: Optional module for ECDH key exchange.
    id: key-exchange-1
  - url: https://github.com/bitcoin-core/secp256k1
    title: 'libsecp256k1: signing and verification'
    published: null
    accessed: '2026-12-03'
    quote: secp256k1 ECDSA signing/verification and key generation.
    id: signatures-1
scopes:
  - id: primitive-api
    label: secp256k1 primitive implementations
    operation: primitive-api
    plane: data
    applies_when: The documented ECDSA, Schnorr and optional ECDH APIs, used locally by consumers.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: This is the library's optional ECDH module on secp256k1. Applications decide whether to use it.
        basis: primary
        since_version: null
        algorithm: ECDH (secp256k1)
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: The library implements ECDSA and offers an optional module for Bitcoin's BIP 340 Schnorr scheme.
        basis: primary
        since_version: null
        algorithm: ECDSA and BIP 340 Schnorr (secp256k1)
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# libsecp256k1

libsecp256k1 implements secp256k1 ECDSA and offers modules for Schnorr signatures and ECDH.

Network entries for the signing paths covered here.

- [Bitcoin](./bitcoin.md)
