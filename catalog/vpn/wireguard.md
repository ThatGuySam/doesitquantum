---
schema_version: 3
description: WireGuard is a VPN implementation that creates encrypted network tunnels.
description_source: https://www.wireguard.com/
latest_known_version: 1.0.20260223 (wireguard-tools)
latest_known_version_source: https://git.zx2c4.com/wireguard-tools/refs/tags
latest_known_version_checked: 2027-01-01
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
summary: "WireGuard’s own key exchange (Curve25519) is not post-quantum. An optional 256-bit pre-shared key, distributed separately, can add post-quantum secrecy, and providers such as Mullvad and IVPN fill it from a post-quantum exchange."
last_verified: 2027-01-01
confidence: "primary"
statement_hosts:
  - "lists.zx2c4.com"
  - "git.zx2c4.com"
  - "www.wireguard.com"
statements:
  - url: https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html
    title: WireGuard v2 investigation
    publisher: WireGuard
    published: 2026-12-02
    accessed: 2026-12-16
    kind: roadmap
    quote: "Moving forward, I've already begun investigating updating the protocol\nfor a WireGuard v2."
  - url: https://git.zx2c4.com/wireguard-tools/refs/tags
    title: WireGuard tools release tags
    publisher: WireGuard
    published: null
    accessed: 2027-01-01
    kind: release-notes
    quote: v1.0.20260223
  - url: https://www.wireguard.com/protocol/
    title: Protocol & Cryptography - WireGuard
    publisher: WireGuard
    published: null
    accessed: 2026-12-03
    kind: documentation
    quote: If an additional layer of symmetric-key crypto is required (for, say, post-quantum resistance), WireGuard also supports an optional pre-shared key that is mixed into the public key cryptography.
  - url: https://www.wireguard.com/known-limitations/
    title: Known Limitations
    published: null
    quote: WireGuard is not, by default, post-quantum secure. However, the pre-shared key parameter can be used to add a layer of post-quantum secrecy.
    accessed: 2026-12-10
    kind: documentation
    publisher: WireGuard
headline_scope: stock-peer-tunnel
scope_sources:
  - id: stock-ecdh
    url: https://www.wireguard.com/protocol/
    title: Protocol & Cryptography - WireGuard
    quote: Curve25519 for ECDH
    published: null
    accessed: 2026-12-03
scopes:
  - id: stock-peer-tunnel
    label: Stock peer tunnel
    operation: peer-session
    plane: data
    applies_when: The stock WireGuard protocol handshake uses its specified Curve25519 public-key exchange.
    roles:
      - peer
    role_coverage: complete
    role_source_refs:
      - stock-ecdh
    claims:
      - role: peer
        capability: key_exchange
        status: not-pq
        basis: primary
        source_refs:
          - stock-ecdh
        note: Stock WireGuard uses classical Curve25519 ECDH. A separately distributed preshared key does not change the public-key exchange.
        since_version: null
        algorithm: null
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
distributions:
  - platform: macos
    store: mac-app-store
    id: "1451685025"
    url: https://apps.apple.com/us/app/wireguard/id1451685025?platform=mac
registry: mac-app-store/1451685025
---

WireGuard’s own key exchange (Curve25519) is not post-quantum. An optional 256-bit pre-shared key, distributed separately, can add post-quantum secrecy, and providers such as Mullvad and IVPN fill it from a post-quantum exchange.

On December 2, the project [announced that it was investigating WireGuard v2](https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html). The announcement gives no release date or choice of replacement algorithm.

## Official statements

- [WireGuard v2 investigation](<https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html>) · 2026-12-02
- [WireGuard tools release tags](<https://git.zx2c4.com/wireguard-tools/refs/tags>) · read 2027-01-01
- [Protocol &#38; Cryptography - WireGuard](<https://www.wireguard.com/protocol/>) · read 2026-12-03
- [Known Limitations](<https://www.wireguard.com/known-limitations/>) · read 2026-12-10
