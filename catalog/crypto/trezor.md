---
schema_version: 1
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
---

# Trezor hardware wallets

Trezor's Bitcoin transaction signatures follow Bitcoin's rules. Safe 7 also uses post-quantum signatures for firmware checks and device authenticity.

Network entries for the signing paths covered here.

- [Bitcoin](./bitcoin.md)
