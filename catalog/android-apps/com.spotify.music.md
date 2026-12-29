---
schema_version: 3
description: "Spotify for Android plays music and lets connected apps control playback."
description_source: https://raw.githubusercontent.com/spotify/android-sdk/5aa4d62465f61a0677081ae9a3108177d0365fc3/README.md
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: play/com.spotify.music
distributions:
  - platform: android
    store: play
    id: com.spotify.music
    url: https://play.google.com/store/apps/details?id=com.spotify.music&hl=en_US&gl=US
id: com.spotify.music
name: Spotify for Android
kind: app
ecosystem: android-apps
vendor: Spotify AB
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
summary: Spotify’s Android SDK documents playback control through the Spotify app. That integration leaves the app’s own key exchange and signature algorithms unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://play.google.com/store/apps/details?id=com.spotify.music&hl=en_US&gl=US
priority: low
---

Spotify’s Android SDK documents playback control through the Spotify app. That integration leaves the app’s own key exchange and signature algorithms unverified.
