---
schema_version: 3
description: null
description_source: null
latest_known_version: 4.7.10220.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9NF8H0H7WMLT%2C9PF4KZ2VN4W9%2C9NXQXXLFST89%2C9MV0B5HZVK9Z%2C9NTXR16HNW1T%2C9WZDNCRDFNG7%2C9PM860492SZD%2C9NQ7512CXL7T%2C9P1J8S7CCWWT%2C9PNRBTZXMB4Z&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9P1J8S7CCWWT
distributions:
  - platform: windows
    store: microsoft-store
    id: 9P1J8S7CCWWT
    url: https://apps.microsoft.com/detail/9P1J8S7CCWWT?hl=en-US&gl=US
id: microsoft-clipchamp
name: Microsoft Clipchamp
kind: app
ecosystem: desktop-apps
vendor: Microsoft Corp.
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: First-party sources checked 2026-12-10. The build’s default post-quantum key exchange remains unverified.
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: First-party sources checked 2026-12-10.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.microsoft.com/detail/9P1J8S7CCWWT?hl=en-US&gl=US
priority: high
dependencies:
  - target: tool/edge-webview2
    constraint: Possible HTTPS transport when the Windows desktop app uses the installed WebView2 runtime
    usage: possible
    phase: runtime
    source: https://support.microsoft.com/en-us/clipchamp/how-clipchamp-stores-and-processes-media-files-in-editing-projects
    basis: inferred
---

First-party sources checked 2026-12-10.
