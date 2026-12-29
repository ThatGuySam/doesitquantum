---
schema_version: 3
description: "Microsoft Authenticator helps Android users sign in with passkeys, approval notifications or verification codes."
description_source: https://raw.githubusercontent.com/MicrosoftDocs/entra-docs/0f326836a5a7073ef011c72fcfbddd520a540384/docs/identity/authentication/concept-authentication-authenticator-app.md
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: play/com.azure.authenticator
distributions:
  - platform: android
    store: play
    id: com.azure.authenticator
    url: https://play.google.com/store/apps/details?id=com.azure.authenticator&hl=en_US&gl=US
id: com.azure.authenticator
name: Microsoft Authenticator for Android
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
    - id: microsoft-2026
      url: https://www.microsoft.com/en-us/security/blog/2026/06/30/microsoft-advances-quantum-safe-security-as-the-risk-timeline-shifts/
      title: Accelerating the quantum-safe timeline
      published: 2026-06-30
      quote: we are acting on this shift by bringing our quantum-safe timeline forward
      accessed: 2026-12-10
    - id: microsoft-2025
      url: https://www.microsoft.com/en-us/security/blog/2025/08/20/quantum-safe-security-progress-towards-next-generation-cryptography/
      title: "Quantum-safe security: Progress towards next-generation cryptography"
      published: 2025-08-20
      quote: we previewed PQC capabilities for Windows Insiders and Linux
      accessed: 2026-12-10
    - id: android-conscrypt
      url: https://source.android.com/docs/core/ota/modular-system/conscrypt?hl=en
      title: Conscrypt Android module
      published: null
      quote: provide the Android TLS implementation
      accessed: 2026-12-10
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
summary: Microsoft Authenticator would offer classical key exchange if it used Android 17’s default Conscrypt TLS groups. The app’s actual TLS provider is unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://play.google.com/store/apps/details?id=com.azure.authenticator&hl=en_US&gl=US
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

Microsoft Authenticator would offer classical key exchange if it used Android 17’s default Conscrypt TLS groups. The app’s actual TLS provider is unverified.
