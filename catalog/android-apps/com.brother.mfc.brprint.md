---
schema_version: 3
description: Brother iPrint&Scan sends print and scan jobs to supported Brother devices.
description_source: https://support.brother.com/g/s/hf/information/supportcenter/PromotionPage/en.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The publisher confirms the product and its use, and post-quantum capabilities are unverified.
aliases: []
registry: play/com.brother.mfc.brprint
distributions:
  - platform: android
    store: play
    id: com.brother.mfc.brprint
    url: https://play.google.com/store/apps/details?id=com.brother.mfc.brprint
id: com.brother.mfc.brprint
name: Brother iPrint&Scan for Android
kind: app
priority: high
ecosystem: android-apps
vendor: Brother Industries, Ltd.
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: not-pq
  since_version: null
  algorithm: null
  note: "Inferred from Android Conscrypt. AOSP android-17.0.0_r2 initializes TLS with X25519, P-256 and P-384, and recognizes X25519MLKEM768 only as an explicit choice. Version 6.14.2 was opened on 2026-12-13 (a mirror copy; the signature was not verified). It bundles OkHttp 3.10.0 and Apache HttpClient with no TLS library and no post-quantum identifiers. No connection was observed."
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
summary: "The shipped app bundles no TLS library, so the status follows Android’s system TLS default. This is an inference from the package contents, not an observed connection."
last_verified: 2026-12-13
confidence: unverified
upstream_url: https://support.brother.com/g/s/hf/information/supportcenter/PromotionPage/en.html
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

The shipped app bundles no TLS library, so the status follows Android’s system TLS default. This is an inference from the package contents, not an observed connection.
