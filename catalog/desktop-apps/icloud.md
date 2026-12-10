---
schema_version: 3
description: null
description_source: null
latest_known_version: 15.11.50.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9WZDNCRFJ3TJ%2C9NBDXK71NK08%2C9NZVDKPMR9RD%2C9PB2MZ1ZMB1S%2C9NTM2QC6QWS7%2C9PKTQ5699M62%2C9P6RC76MSMMJ%2C9PFHDSF91B9R%2C9PFHDD62MXS1%2C9NR87D6JD37P&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9PKTQ5699M62
distributions:
  - platform: windows
    store: microsoft-store
    id: 9PKTQ5699M62
    url: https://apps.microsoft.com/detail/9PKTQ5699M62?hl=en-US&gl=US
id: icloud
name: iCloud
kind: app
ecosystem: desktop-apps
vendor: Apple Inc.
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
upstream_url: https://apps.microsoft.com/detail/9PKTQ5699M62?hl=en-US&gl=US
priority: high
dependencies:
  - target: tool/schannel
    basis: inferred
    phase: runtime
    usage: possible
    constraint: Store 15.11.50.0, iCloud for Windows HTTPS connections when using native Windows APIs
    source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9PKTQ5699M62&market=US&languages=en-us
---

First-party sources checked 2026-12-10.
