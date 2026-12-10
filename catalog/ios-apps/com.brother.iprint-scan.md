---
schema_version: 3
description: Brother iPrint&Scan sends print and scan jobs to supported Brother devices.
description_source: https://support.brother.com/g/s/hf/information/supportcenter/PromotionPage/en.html
latest_known_version: 6.15.5
latest_known_version_source: https://itunes.apple.com/lookup?id=1668000334,1205990992,1096918571,1137397744,1511601750,363590051,382775642&country=us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The publisher confirms the product and its use, and post-quantum capabilities are unverified.
aliases: []
registry: app-store/382775642
distributions:
  - platform: ios
    store: app-store
    id: "382775642"
    url: https://apps.apple.com/us/app/brother-iprint-scan/id382775642?uo=4
id: com.brother.iprint-scan
name: Brother iPrint&Scan for iOS
kind: app
priority: high
ecosystem: ios-apps
vendor: Brother Industries, Ltd.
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
summary: Brother iPrint&Scan sends print and scan jobs to supported Brother devices.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://support.brother.com/g/s/hf/information/supportcenter/PromotionPage/en.html
dependencies:
  - target: tool/network-framework
    constraint: Possible outbound TLS through iOS URLSession or Network.framework. The installed OS and active transport configuration determine the TLS offer.
    basis: inferred
    usage: possible
    phase: runtime
    source: https://developer.apple.com/tutorials/data/documentation/network.json
---

Brother iPrint&Scan sends print and scan jobs to supported Brother devices.
