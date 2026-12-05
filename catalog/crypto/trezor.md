---
schema_version: 3
description: Trezor hardware wallets store private keys and sign cryptocurrency transactions.
description_source: https://docs.trezor.io/trezor-firmware/common/bitcoin-signing.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
id: "trezor"
name: "Trezor hardware wallets"
kind: "app"
ecosystem: "crypto"
vendor: "Trezor"
parent: null
uses_public_key_crypto: "yes"
summary: "Trezor's Bitcoin transaction signatures follow Bitcoin's rules. Safe 7 also uses post-quantum signatures for firmware checks and device authenticity."
last_verified: "2026-12-03"
confidence: "primary"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The wallet-to-server key exchange used in production is unverified."
  sources: []
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "ECDSA and BIP 340 Schnorr (secp256k1)"
  note: "This rating covers Bitcoin transaction signing. Trezor documents hybrid Ed25519 and SLH-DSA firmware validation on Safe 7, plus ML-DSA-44 in the Safe 7 device authenticity check from May 2026. Those signatures concern the device and firmware."
  sources:
    - url: "https://docs.trezor.io/trezor-firmware/common/bitcoin-signing.html"
      title: "Trezor firmware: Bitcoin signing"
      published: null
      accessed: "2026-12-03"
      quote: "so that Trezor can compute the transaction digest which it then signs."
    - url: "https://trezor.io/guides/trezor-devices/trezor-safe-7/going-quantum-our-choices-for-trezor-safe-7-s-quantum-readiness"
      title: "Trezor Safe 7: firmware signatures"
      published: null
      accessed: "2026-12-03"
      quote: "Trezor Safe 7 requires both EdDSA and SLH-DSA-128 signatures to validate firmware updates."
    - url: "https://trezor.io/learn/security-privacy/how-trezor-keeps-you-safe/trezor-safe-device-authentication-check"
      title: "Trezor: Safe device authentication check"
      published: null
      accessed: "2026-12-03"
      quote: "the device verification process now also checks a signature from the MCU using ML-DSA-44"
    - url: "https://bips.dev/340/"
      title: "BIP 340: Schnorr Signatures for secp256k1"
      published: "2020-01-19"
      accessed: "2026-12-03"
      quote: "Bitcoin has traditionally used ECDSA signatures over the secp256k1 curve with SHA256 hashes for authenticating transactions."
headline_scope: wallet-signing
scope_sources:
  - url: https://docs.trezor.io/trezor-firmware/common/bitcoin-signing.html
    title: 'Trezor firmware: Bitcoin signing'
    published: null
    accessed: '2026-12-03'
    quote: so that Trezor can compute the transaction digest which it then signs.
    id: signatures-1
  - url: https://bips.dev/340/
    title: 'BIP 340: Schnorr Signatures for secp256k1'
    published: '2020-01-19'
    accessed: '2026-12-03'
    quote: Bitcoin has traditionally used ECDSA signatures over the secp256k1 curve with SHA256 hashes for authenticating transactions.
    id: signatures-4
  - url: https://trezor.io/guides/trezor-devices/trezor-safe-7/going-quantum-our-choices-for-trezor-safe-7-s-quantum-readiness
    title: 'Trezor Safe 7: firmware signatures'
    published: null
    accessed: '2026-12-03'
    quote: Trezor Safe 7 requires both EdDSA and SLH-DSA-128 signatures to validate firmware updates.
    id: signatures-2
  - url: https://trezor.io/learn/security-privacy/how-trezor-keeps-you-safe/trezor-safe-device-authentication-check
    title: 'Trezor: Safe device authentication check'
    published: null
    accessed: '2026-12-03'
    quote: the device verification process now also checks a signature from the MCU using ML-DSA-44
    id: signatures-3
scopes:
  - id: wallet-signing
    label: Trezor Bitcoin transaction signing
    operation: wallet-signing
    plane: at-rest
    applies_when: Signing the named blockchain transaction with the wallet’s ordinary account or spending key. Device identity, backups and network connections
      are separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-4
    claims:
      - role: local
        capability: signatures
        status: not-pq
        note: This rating covers Bitcoin transaction signing. Trezor documents hybrid Ed25519 and SLH-DSA firmware validation on Safe 7, plus ML-DSA-44
          in the Safe 7 device authenticity check from May 2026. Those signatures concern the device and firmware.
        basis: primary
        since_version: null
        algorithm: ECDSA and BIP 340 Schnorr (secp256k1)
        source_refs:
          - signatures-1
          - signatures-4
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: firmware-update
    label: Trezor Safe 7 firmware update verification
    operation: code-signing
    plane: update
    applies_when: The Trezor Safe 7 firmware update verification flow.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-2
      - signatures-3
      - signatures-4
    claims:
      - role: local
        capability: signatures
        status: pq-default
        note: The Safe 7 requires both EdDSA and SLH-DSA-128 for firmware updates.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
  - id: device-identity
    label: Trezor Safe 7 device attestation
    operation: device-signing
    plane: data
    applies_when: The updated Trezor Safe 7 challenge-response, with Trezor Suite initiating the check and the device responding.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - signatures-1
      - signatures-2
      - signatures-3
      - signatures-4
    claims:
      - role: client
        capability: signatures
        status: pq-default
        note: Trezor Suite checks the Safe 7 MCU signature using ML-DSA-44 in the updated authenticity check.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-3
      - role: server
        capability: signatures
        status: pq-default
        note: Trezor Suite checks the Safe 7 MCU signature using ML-DSA-44 in the updated authenticity check.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-3
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

# Trezor hardware wallets

Trezor's Bitcoin transaction signatures follow Bitcoin's rules. Safe 7 also uses post-quantum signatures for firmware checks and device authenticity.

Network entries for the signing paths covered here.

- [Bitcoin](./bitcoin.md)
