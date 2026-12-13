---
schema_version: 3
description: WireGuard's protocol defines how VPN peers establish keys and exchange encrypted packets.
description_source: https://www.wireguard.com/protocol/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
summary: "The WireGuard protocol’s Curve25519 handshake is not post-quantum. An optional pre-shared key can protect recorded traffic but adds no post-quantum public-key exchange."
last_verified: "2026-12-09"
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
headline_scope: vpn
scope_sources:
  - url: https://www.wireguard.com/protocol/
    title: Protocol & Cryptography - WireGuard
    published: null
    accessed: '2026-12-03'
    quote: Curve25519 for ECDH
    id: key-exchange-1
  - url: https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html
    title: Post Quantum WireGuard, WireGuard v2, ongoing AI discoveries, and so forth
    published: '2026-12-02'
    accessed: '2026-12-03'
    quote: WireGuard has a 256-bit pre-shared key option
    id: key-exchange-2
  - url: https://www.wireguard.com/protocol/
    title: Protocol & Cryptography - WireGuard
    published: null
    accessed: '2026-12-03'
    quote: Curve25519 for ECDH
    id: signatures-1
  - url: https://www.wireguard.com/protocol/
    title: Protocol & Cryptography - WireGuard
    published: null
    accessed: '2026-12-03'
    quote: Noise_IKpsk2_25519_ChaChaPoly_BLAKE2s
    id: signatures-2
scopes:
  - id: vpn
    label: Stock WireGuard peer handshake
    operation: vpn
    plane: data
    applies_when: The WireGuard protocol’s stock Curve25519 handshake between peers. A provisioned symmetric preshared key is separate.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
    claims:
      - role: peer
        capability: key_exchange
        status: not-pq
        note: The optional independently distributed secret supplements the classical public-key handshake.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: peer
        capability: signatures
        status: not-applicable
        note: The Noise handshake authenticates with static DH keys.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
          - signatures-2
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

The WireGuard protocol’s Curve25519 handshake is not post-quantum. An optional pre-shared key can protect recorded traffic but adds no post-quantum public-key exchange.

## Official statements

- [Protocol &#38; Cryptography - WireGuard](<https://www.wireguard.com/protocol/>) · read 2026-12-03
