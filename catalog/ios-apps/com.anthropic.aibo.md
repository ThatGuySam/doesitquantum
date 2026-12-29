---
schema_version: 3
description: Claude Duet is a productivity app for iOS from Anthropic.
description_source: https://itunes.apple.com/lookup?id=6803276000&country=us
latest_known_version: 1.261218.19
latest_known_version_source: https://itunes.apple.com/lookup?id=6803276000&country=us
latest_known_version_checked: 2026-12-21
status_changed: 2026-12-29
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The App Store record does not establish which network or cryptographic libraries this iOS build uses.
aliases: []
registry: app-store/6803276000
distributions:
  - platform: ios
    store: app-store
    id: "6803276000"
    url: https://apps.apple.com/us/app/claude-duet-by-anthropic/id6803276000
id: com.anthropic.aibo
name: Claude Duet by Anthropic
kind: app
priority: high
ecosystem: ios-apps
vendor: Anthropic PBC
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
summary: Apple lists Claude Duet separately from Claude for iOS. Its key exchange and signatures remain unverified.
last_verified: 2026-12-29
confidence: unverified
upstream_url: https://apps.apple.com/us/app/claude-duet-by-anthropic/id6803276000
---

Anthropic PBC publishes Claude Duet under `com.anthropic.aibo`. The separate [Claude for iOS listing](https://apps.apple.com/us/app/claude-by-anthropic/id6473753684) has a different bundle ID. Evidence for one build cannot establish the other’s network behavior.
