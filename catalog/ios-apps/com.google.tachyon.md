---
schema_version: 3
description: Google Meet provides video meetings and calls.
description_source: https://support.google.com/meet/answer/12387350
latest_known_version: "388.0"
latest_known_version_source: https://itunes.apple.com/lookup?id=1668000334,1205990992,1096918571,1137397744,1511601750,363590051,382775642&country=us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The publisher confirms the product and its use, and post-quantum capabilities are unverified.
aliases: []
registry: app-store/1096918571
distributions:
  - platform: ios
    store: app-store
    id: "1096918571"
    url: https://apps.apple.com/us/app/google-meet/id1096918571?uo=4
id: com.google.tachyon
name: Google Meet for iOS
kind: app
priority: high
ecosystem: ios-apps
vendor: Google LLC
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
summary: Google Meet provides video meetings and calls.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://support.google.com/meet/answer/12387350
dependencies:
  - target: tool/network-framework
    constraint: Possible outbound TLS through iOS URLSession or Network.framework. The installed OS and active transport configuration determine the TLS offer.
    basis: inferred
    usage: possible
    phase: runtime
    source: https://developer.apple.com/tutorials/data/documentation/network.json
---

Google Meet provides video meetings and calls.
