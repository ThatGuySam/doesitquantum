---
schema_version: 1
id: "wireguard-protocol"
name: "WireGuard protocol"
kind: "protocol"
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
summary: "An optional strong preshared key protects recorded traffic without adding a PQ public-key exchange."
last_verified: "2026-12-03"
confidence: "primary"
statement_hosts:
  - "www.wireguard.com"
statements:
  - url: "https://www.wireguard.com/protocol/"
    title: "Protocol & Cryptography - WireGuard"
    publisher: "WireGuard"
    published: null
    accessed: "2026-12-03"
    kind: "documentation"
    quote: "If an additional layer of symmetric-key crypto is required (for, say, post-quantum resistance), WireGuard also supports an optional pre-shared key that is mixed into the public key cryptography."
---

An optional strong preshared key protects recorded traffic without adding a PQ public-key exchange.

## Official statements

- [Protocol &#38; Cryptography - WireGuard](<https://www.wireguard.com/protocol/>) · read 2026-12-03
