---
schema_version: 3
description: Zoom Workplace provides meetings and team communication.
description_source: https://zoom.us/download
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: Zoom uses public-key cryptography in its end-to-end encrypted meeting protocol.
aliases: []
registry: winget/Zoom.Zoom
distributions:
  - platform: windows
    store: winget
    id: Zoom.Zoom
    url: https://github.com/microsoft/winget-pkgs/tree/master/manifests/z/Zoom/Zoom
  - platform: macos
    store: direct
    id: zoom-workplace-macos
    url: https://zoom.us/download
  - platform: linux
    store: direct
    id: zoom-workplace-linux
    url: https://zoom.us/download
id: zoom-workplace
name: Zoom Workplace for desktop
kind: app
priority: high
ecosystem: desktop-apps
vendor: Zoom Communications, Inc.
parent: null
uses_public_key_crypto: yes
key_exchange:
  status: pq-opt-in
  since_version: 6.0.10
  algorithm: Hybrid ML-KEM or Kyber with classical ECDH
  requires:
    - setting
  note: Allow and use end-to-end encryption for the meeting. All participants need Zoom Workplace 6.0.10+ or Zoom Rooms 6.1.0+.
  sources:
    - url: https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0065408
      title: Using end-to-end encryption (E2EE) in Zoom meetings
      quote: Zoom Workplace desktop or mobile app version 6.0.10 or higher
      accessed: 2026-12-10
      published: null
    - url: https://www.zoom.com/en/blog/guide-to-post-quantum-end-to-end-encryption/
      title: Your guide to post-quantum end-to-end encryption and how Zoom can help
      quote: requires ML-KEM (768 or 1024) to be combined with ECDH or X25519
      accessed: 2026-12-10
      published: null
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: Zoom Workplace uses post-quantum key exchange in meetings with end-to-end encryption enabled and compatible clients for all participants.
last_verified: 2026-12-10
confidence: primary
upstream_url: https://zoom.us/download
---

Zoom Workplace uses post-quantum key exchange in meetings with end-to-end encryption enabled and compatible clients for all participants.
