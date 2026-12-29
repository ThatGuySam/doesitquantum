---
schema_version: 3
description: "Microsoft Word lets Android users view and edit documents."
description_source: https://raw.githubusercontent.com/MicrosoftDocs/office-developer-client-docs/eedbd61ca40689e7cfed5e1cfd9440a9dc3ab7a5/docs/integration/integrate-with-office-from-android-applications.md
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: play/com.microsoft.office.word
distributions:
  - platform: android
    store: play
    id: com.microsoft.office.word
    url: https://play.google.com/store/apps/details?id=com.microsoft.office.word&hl=en_US&gl=US
id: com.microsoft.office.word
name: "Microsoft Word: Edit Documents"
kind: app
ecosystem: android-apps
vendor: Microsoft Corporation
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
summary: Microsoft Word would offer classical key exchange if it used Android 17’s default Conscrypt TLS groups. The app’s actual TLS provider is unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://play.google.com/store/apps/details?id=com.microsoft.office.word&hl=en_US&gl=US
priority: high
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

Microsoft Word would offer classical key exchange if it used Android 17’s default Conscrypt TLS groups. The app’s actual TLS provider is unverified.
