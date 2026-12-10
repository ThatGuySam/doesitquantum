---
schema_version: 3
description: TradingView provides market charts, alerts and trading tools.
description_source: https://www.tradingview.com/support/solutions/43000506667-where-can-i-download-the-app/
latest_known_version: 2.145.0
latest_known_version_source: https://itunes.apple.com/lookup?id=1668000334,1205990992,1096918571,1137397744,1511601750,363590051,382775642&country=us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The publisher confirms the product and its use, and post-quantum capabilities are unverified.
aliases: []
registry: app-store/1205990992
distributions:
  - platform: ios
    store: app-store
    id: "1205990992"
    url: https://apps.apple.com/us/app/tradingview-track-all-markets/id1205990992?uo=4
id: com.tradingview.tradingviewapp
name: TradingView for iOS
kind: app
priority: high
ecosystem: ios-apps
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
summary: TradingView provides market charts, alerts and trading tools.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://www.tradingview.com/support/solutions/43000506667-where-can-i-download-the-app/
dependencies:
  - target: tool/network-framework
    constraint: Possible outbound TLS through iOS URLSession or Network.framework. The installed OS and active transport configuration determine the TLS offer.
    basis: inferred
    usage: possible
    phase: runtime
    source: https://developer.apple.com/tutorials/data/documentation/network.json
---

TradingView provides market charts, alerts and trading tools.
