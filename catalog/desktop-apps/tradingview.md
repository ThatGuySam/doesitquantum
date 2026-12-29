---
schema_version: 3
description: TradingView provides market charts, alerts and trading tools.
description_source: https://www.tradingview.com/desktop/
latest_known_version: 3.5.1.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9WZDNCRFJ3L1%2C9WZDNCRFJ41Q%2C9WZDNCRFJ4P8%2C9P6PMZTM93LR%2C9NBLGGH4VVNH%2C9WZDNCRFJ15T%2C9NDJWKSTBT25%2C9PP3C07GTVRH%2C9WZDNCRFJBH4%2C9NBLGGH67WLK&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9NDJWKSTBT25
distributions:
  - platform: windows
    store: microsoft-store
    id: 9NDJWKSTBT25
    url: https://apps.microsoft.com/detail/9NDJWKSTBT25?hl=en-US&gl=US
  - platform: macos
    store: direct
    id: tradingview-macos
    url: https://www.tradingview.com/desktop/
  - platform: linux
    store: snap
    id: tradingview
    url: https://snapcraft.io/tradingview
id: tradingview
name: TradingView for desktop
kind: app
ecosystem: desktop-apps
vendor: TradingView, Inc.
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
summary: The reviewed TradingView Mac package includes Node.js and BoringSSL. Which library handles each connection and which TLS groups it offers remain unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://www.tradingview.com/desktop/
priority: high
dependencies:
  - basis: bundled-observed
    constraint: 24.22.1
    source: https://tvd-packages.tradingview.com/stable/3.5.1/darwin/TradingView.dmg
    target: runtime/nodejs
    usage: possible
  - basis: bundled-observed
    constraint: "*"
    source: https://tvd-packages.tradingview.com/stable/3.5.1/darwin/TradingView.dmg
    target: tool/boringssl
    usage: possible
---

The reviewed TradingView Mac package includes Node.js and BoringSSL. Which library handles each connection and which TLS groups it offers remain unverified.
