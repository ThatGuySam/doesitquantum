---
schema_version: 3
description: "Hotspot Shield provides a VPN and Wi-Fi proxy for Windows."
description_source: https://apps.microsoft.com/detail/9WZDNCRDFNG7?hl=en-US&gl=US
latest_known_version: 2.14.15.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9NF8H0H7WMLT%2C9PF4KZ2VN4W9%2C9NXQXXLFST89%2C9MV0B5HZVK9Z%2C9NTXR16HNW1T%2C9WZDNCRDFNG7%2C9PM860492SZD%2C9NQ7512CXL7T%2C9P1J8S7CCWWT%2C9PNRBTZXMB4Z&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9WZDNCRDFNG7
distributions:
  - platform: windows
    store: microsoft-store
    id: 9WZDNCRDFNG7
    url: https://apps.microsoft.com/detail/9WZDNCRDFNG7?hl=en-US&gl=US
id: hotspot-shield-vpn-wifi-proxy
name: Hotspot Shield VPN - Wifi Proxy (Windows)
kind: app
ecosystem: desktop-apps
vendor: Pango Inc.
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-pq
  since_version: null
  algorithm: ECDHE
  note: Hotspot Shield documents classical TLS 1.2 ECDHE for the Windows Hydra VPN tunnel. Automatic can select a different protocol.
  sources:
    - id: hotspot-hydra
      url: https://support.hotspotshield.com/en/windows-hotspot-shield/security-and-privacy/does-hotspot-shield-allow-the-hydra-code-to-be-audited-by-third-party-experts
      title: Does Hotspot Shield allow the Hydra code to be audited by third-party experts?
      published: null
      quote: It uses RSA certificates with 2048 bit key for server authentication and Elliptic Curve Diffie-Hellman algorithm (ECDHE) for Ephemeral Key Exchange.
      accessed: 2026-12-10
    - id: hotspot-modes
      url: https://support.hotspotshield.com/en/general/announcements/which-vpn-protocol-should-i-choose
      title: Which VPN protocol should I choose?
      published: null
      quote: We recommend using Hydra or Automatic whenever possible
      accessed: 2026-12-10
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Hotspot Shield documents classical TLS 1.2 ECDHE for the Windows Hydra VPN tunnel.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://apps.microsoft.com/detail/9WZDNCRDFNG7?hl=en-US&gl=US
priority: high
statements:
  - url: https://support.hotspotshield.com/en/windows-hotspot-shield/security-and-privacy/does-hotspot-shield-allow-the-hydra-code-to-be-audited-by-third-party-experts
    title: Does Hotspot Shield allow the Hydra code to be audited by third-party experts?
    published: null
    quote: It uses RSA certificates with 2048 bit key for server authentication and Elliptic Curve Diffie-Hellman algorithm (ECDHE) for Ephemeral Key Exchange.
    accessed: 2026-12-10
    kind: documentation
    publisher: Hotspot Shield
  - url: https://support.hotspotshield.com/en/general/announcements/which-vpn-protocol-should-i-choose
    title: Which VPN protocol should I choose?
    published: null
    quote: We recommend using Hydra or Automatic whenever possible
    accessed: 2026-12-10
    kind: documentation
    publisher: Hotspot Shield
statement_hosts:
  - support.hotspotshield.com
---

Hotspot Shield documents classical TLS 1.2 ECDHE for the Windows Hydra VPN tunnel.

## Official statements

- [Does Hotspot Shield allow the Hydra code to be audited by third-party experts?](<https://support.hotspotshield.com/en/windows-hotspot-shield/security-and-privacy/does-hotspot-shield-allow-the-hydra-code-to-be-audited-by-third-party-experts>) · read 2026-12-10
- [Which VPN protocol should I choose?](<https://support.hotspotshield.com/en/general/announcements/which-vpn-protocol-should-i-choose>) · read 2026-12-10
