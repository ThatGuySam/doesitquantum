---
schema_version: 3
description: Microsoft Teams for Android lets people chat and view cards shared from Business Central.
description_source: https://raw.githubusercontent.com/MicrosoftDocs/dynamics365smb-docs/50626bf4dafa98f63fb17372524a9b9fea7cadb9/business-central/teams-faq.md
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-11
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: play/com.microsoft.teams
distributions:
  - platform: android
    store: play
    id: com.microsoft.teams
    url: https://play.google.com/store/apps/details?id=com.microsoft.teams&hl=en_US&gl=US
id: com.microsoft.teams
name: Microsoft Teams for Android
kind: app
ecosystem: android-apps
vendor: Microsoft Corporation
parent: null
uses_public_key_crypto: indirect
key_exchange:
  algorithm: null
  note: ""
  since_version: null
  sources: []
  status: unknown
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Not reviewed yet.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://play.google.com/store/apps/details?id=com.microsoft.teams&hl=en_US&gl=US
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

Not reviewed yet.
