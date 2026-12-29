---
schema_version: 3
description: "VPN Unlimited is a Windows VPN app from KeepSolid."
description_source: https://apps.microsoft.com/detail/9NRQBLR605RG?hl=en-US&gl=US
latest_known_version: 9.6.22.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9PJMTJ0WTCTZ%2C9PFDF2ZD4Z4N%2C9P03BZ82L9F2%2C9NCC12H4QBNV%2C9NRQBLR605RG%2C9P98T77876KZ%2C9PB13JL37ZV4%2C9NGH46HL4GSS%2C9P16ZMFHKMCG%2C9PCFS5B6T72H&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9NRQBLR605RG
distributions:
  - platform: windows
    store: microsoft-store
    id: 9NRQBLR605RG
    url: https://apps.microsoft.com/detail/9NRQBLR605RG?hl=en-US&gl=US
id: vpn-unlimited
name: VPN Unlimited®
kind: app
ecosystem: desktop-apps
vendor: KeepSolid Inc.
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: VPN Unlimited documents an optional WireGuard configuration on Windows. The default tunnel protocol and key exchange remain unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.microsoft.com/detail/9NRQBLR605RG?hl=en-US&gl=US
priority: high
dependencies:
  - target: vpn/wireguard
    constraint: The Windows app when configured to connect using WireGuard.
    basis: declared
    usage: possible
    phase: runtime
    source: https://www.vpnunlimited.com/help/manuals/wireguard/windows
---

VPN Unlimited documents an optional WireGuard configuration on Windows. The default tunnel protocol and key exchange remain unverified.
