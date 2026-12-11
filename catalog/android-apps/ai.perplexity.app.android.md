---
schema_version: 3
description: Perplexity provides AI-assisted search and research.
description_source: https://www.perplexity.ai/mobile
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The publisher confirms the product and its use, and post-quantum capabilities are unverified.
aliases: []
registry: play/ai.perplexity.app.android
distributions:
  - platform: android
    store: play
    id: ai.perplexity.app.android
    url: https://play.google.com/store/apps/details?id=ai.perplexity.app.android
id: ai.perplexity.app.android
name: Perplexity for Android
kind: app
priority: high
ecosystem: android-apps
vendor: Perplexity AI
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
summary: Perplexity provides AI-assisted search and research.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://www.perplexity.ai/mobile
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

Perplexity provides AI-assisted search and research.
