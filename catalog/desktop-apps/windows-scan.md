---
schema_version: 3
description: null
description_source: null
latest_known_version: 2014.523.326.3026
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9PLM9XGG6VKS%2C9P6K58THS811%2C9NKSQGP7F2NH%2C9NCBCSZSJRSB%2C9NH2GPH4JZS4%2C9NBLGGH5L9XT%2C9WZDNCRFJ2WL%2C9WZDNCRFJ3PV%2C9NP83LWLPZ9K%2C9N9PHDT62W94&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9WZDNCRFJ3PV
distributions:
  - platform: windows
    store: microsoft-store
    id: 9WZDNCRFJ3PV
    url: https://apps.microsoft.com/detail/9WZDNCRFJ3PV?hl=en-US&gl=US
id: windows-scan
name: Windows Scan
kind: app
ecosystem: desktop-apps
vendor: Microsoft Corporation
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
upstream_url: https://apps.microsoft.com/detail/9WZDNCRFJ3PV?hl=en-US&gl=US
priority: high
dependencies:
  - target: tool/windows-wsd
    constraint: Possible secure WIA network scanning via WSDAPI for a device configured to use HTTPS
    usage: possible
    phase: runtime
    source: https://learn.microsoft.com/en-us/windows-hardware/drivers/image/wia-with-web-services-for-devices
    basis: inferred
---

First-party sources checked 2026-12-10.
