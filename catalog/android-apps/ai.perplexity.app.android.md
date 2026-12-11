---
schema_version: 3
description: Perplexity provides AI-assisted search and research.
description_source: https://www.perplexity.ai/mobile
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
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
  status: not-pq
  since_version: null
  algorithm: null
  note: Inferred from Android Conscrypt. AOSP android-17.0.0_r2 initializes TLS with X25519, P-256 and P-384. The same source recognizes X25519MLKEM768 and MLKEM1024 as explicit group choices. Applies to outbound TLS when the app uses the android system provider. Vendor evidence will replace this.
  sources:
    - url: https://android.googlesource.com/platform/external/conscrypt/+/refs/tags/android-17.0.0_r2/common/src/main/java/org/conscrypt/NativeSsl.java?format=TEXT
      title: AOSP Android 17 Conscrypt default TLS groups
      published: null
      accessed: 2026-12-10
      quote: toBoringSslGroups(new String[] {"X25519", "P-256", "P-384"});
  inference:
    basis: inferred-from-dependency
    confidence: inferred
    replaceable: true
    target: tool/conscrypt
    supplier: Android Conscrypt
    scope: outbound TLS when the app uses the android system provider
    binding: AOSP Android 17 Conscrypt default TLS groups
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
