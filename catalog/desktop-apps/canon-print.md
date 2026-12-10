---
schema_version: 3
description: null
description_source: null
latest_known_version: 2.0.6.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9N1F85V9T8BN%2C9NSGM705MQWC%2C9N97ZCKPD60Q%2C9WZDNCRFJ4MV%2C9PF9RTKMMQ69%2C9NSWT3NTD9L1%2C9NZTWSQNTD0S%2C9NT1R1C2HH7J%2C9P3CP9G025RM%2C9PMK584KQVC2&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9PMK584KQVC2
distributions:
  - platform: windows
    store: microsoft-store
    id: 9PMK584KQVC2
    url: https://apps.microsoft.com/detail/9PMK584KQVC2?hl=en-US&gl=US
id: canon-print
name: Canon PRINT
kind: app
ecosystem: desktop-apps
vendor: Canon Inc.
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  since_version: null
  algorithm: null
  note: First-party sources checked 2026-12-10. The build’s default post-quantum key exchange remains unverified.
  sources: []
signatures:
  status: unknown
  since_version: null
  algorithm: null
  note: ""
  sources: []
summary: First-party sources checked 2026-12-10.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.microsoft.com/detail/9PMK584KQVC2?hl=en-US&gl=US
priority: high
dependencies:
  - target: tool/schannel
    basis: inferred
    phase: runtime
    usage: possible
    constraint: Store 2.0.6.0, Windows HTTPS operations, such as online services, when using native Windows APIs
    source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9PMK584KQVC2&market=US&languages=en-us
---

First-party sources checked 2026-12-10.
