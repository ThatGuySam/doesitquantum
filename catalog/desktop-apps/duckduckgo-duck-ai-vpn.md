---
schema_version: 3
description: DuckDuckGo for Windows is a web browser with built-in privacy protection and DuckDuckGo Search.
description_source: https://raw.githubusercontent.com/duckduckgo/duckduckgo-help-pages/5e11a4669099c53b55ed1640b642513d783523c2/_docs/get-duckduckgo/get-duckduckgo-browser-on-windows.md
latest_known_version: 0.183.3.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9P9XG917PWCJ%2C9N74NHXCH1N6%2C9N8CJ4W95TBZ%2C9MVZQVXJBQ9V%2C9NBLGGH4R2R6%2C9P8JQ0JJSTLL%2C9NQXVPNH8400%2C9N95Q1ZZPMH4%2C9PC3H3V7Q9CH%2C9NBLGGH30XJ3&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9N74NHXCH1N6
distributions:
  - platform: windows
    store: microsoft-store
    id: 9N74NHXCH1N6
    url: https://apps.microsoft.com/detail/9N74NHXCH1N6?hl=en-US&gl=US
id: duckduckgo-duck-ai-vpn
name: DuckDuckGo, Duck.ai, & VPN
kind: app
ecosystem: desktop-apps
vendor: Duck Duck Go, Inc.
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-pq
  since_version: null
  algorithm: null
  note: Inferred from WireGuard. DuckDuckGo documents WireGuard for its VPN tunnel. Stock WireGuard uses classical Curve25519 key exchange. Applies to the enabled Windows VPN tunnel. Vendor evidence will replace this.
  sources:
    - url: https://duckduckgo.com/duckduckgo-help-pages/privacy-pro/vpn/protocols
      title: Default runtime path
      accessed: 2026-12-10
      published: null
      quote: DuckDuckGo VPN uses the fast and secure WireGuard protocol.
    - url: https://www.wireguard.com/protocol/
      title: Protocol & Cryptography - WireGuard
      published: null
      accessed: 2026-12-10
      quote: Curve25519 for ECDH
  inference:
    basis: inferred-from-dependency
    confidence: inferred
    replaceable: true
    target: vpn/wireguard
    supplier: WireGuard
    scope: the enabled Windows VPN tunnel
    binding: stock WireGuard Noise_IKpsk2_25519_ChaChaPoly_BLAKE2s
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: DuckDuckGo documents WireGuard for its VPN. The Windows VPN assessment infers classical Curve25519 key exchange from the standard WireGuard protocol.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.microsoft.com/detail/9N74NHXCH1N6?hl=en-US&gl=US
priority: high
dependencies:
  - target: vpn/wireguard
    constraint: Traffic carried inside the DuckDuckGo VPN tunnel.
    basis: declared
    usage: possible
    phase: runtime
    source: https://duckduckgo.com/duckduckgo-help-pages/privacy-pro/vpn/protocols
---

DuckDuckGo documents WireGuard for its VPN. The Windows VPN assessment infers classical Curve25519 key exchange from the standard WireGuard protocol.
