---
schema_version: 1
id: "wireguard"
name: "WireGuard"
kind: "app"
ecosystem: "vpn"
vendor: "WireGuard"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The optional independently distributed secret supplements the classical public-key handshake."
  sources:
    - url: "https://www.wireguard.com/protocol/"
      title: "Protocol & Cryptography - WireGuard"
      published: null
      accessed: "2026-12-03"
      quote: "Curve25519 for ECDH"
    - url: "https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html"
      title: "Post Quantum WireGuard, WireGuard v2, ongoing AI discoveries, and so forth"
      published: "2026-12-02"
      accessed: "2026-12-03"
      quote: "WireGuard has a 256-bit pre-shared key option"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "The Noise handshake authenticates with static DH keys."
  sources:
    - url: "https://www.wireguard.com/protocol/"
      title: "Protocol & Cryptography - WireGuard"
      published: null
      accessed: "2026-12-03"
      quote: "Curve25519 for ECDH"
    - url: "https://www.wireguard.com/protocol/"
      title: "Protocol & Cryptography - WireGuard"
      published: null
      accessed: "2026-12-03"
      quote: "Noise_IKpsk2_25519_ChaChaPoly_BLAKE2s"
summary: "A securely provisioned 256-bit PSK supplements the stock Curve25519 handshake."
last_verified: "2026-12-03"
confidence: "primary"
---

A securely provisioned 256-bit PSK supplements the stock Curve25519 handshake.
