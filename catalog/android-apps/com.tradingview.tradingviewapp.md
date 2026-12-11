---
schema_version: 3
description: TradingView provides market charts, alerts and trading tools.
description_source: https://www.tradingview.com/support/solutions/43000506667-where-can-i-download-the-app/
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The publisher confirms the product and its use, and post-quantum capabilities are unverified.
aliases: []
registry: play/com.tradingview.tradingviewapp
distributions:
  - platform: android
    store: play
    id: com.tradingview.tradingviewapp
    url: https://play.google.com/store/apps/details?id=com.tradingview.tradingviewapp
id: com.tradingview.tradingviewapp
name: TradingView for Android
kind: app
priority: high
ecosystem: android-apps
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
  - target: tool/conscrypt
    constraint: Possible outbound TLS when the app uses the Android system provider. App transport, Android release and module configuration vary.
    basis: inferred
    usage: possible
    phase: runtime
    source: https://github.com/google/conscrypt
    relationship: context
    scope: Android platform JSSE provider. The app's selected transport is unverified.
---

TradingView provides market charts, alerts and trading tools.
