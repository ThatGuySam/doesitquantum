---
schema_version: 3
description: "Scratch Desktop lets you use Scratch 3 on your computer as a standalone app."
description_source: https://raw.githubusercontent.com/scratchfoundation/scratch-desktop/c8b01324810f691b944fbd137a207dc237bfe163/README.md
latest_known_version: 3.32.1.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9N0866FS04W8%2C9PFGJ25JL6X3%2C9NR5B8GVVM13%2C9PGJGD53TN86%2C9PD0CD1VSZNG%2C9PMXK8CZC7KR%2C9N84P5R9V32W%2C9PD9N7GXC2B7%2C9PG6VWGV9454%2C9NZJNDTLVKR1&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9PFGJ25JL6X3
distributions:
  - platform: windows
    store: microsoft-store
    id: 9PFGJ25JL6X3
    url: https://apps.microsoft.com/detail/9PFGJ25JL6X3?hl=en-US&gl=US
id: scratch-3
name: Scratch 3
kind: app
ecosystem: desktop-apps
vendor: Scratch Foundation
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
summary: The reviewed Scratch 3 Mac package includes Node.js and BoringSSL. Which library handles each connection and which TLS groups it offers remain unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.microsoft.com/detail/9PFGJ25JL6X3?hl=en-US&gl=US
priority: high
dependencies:
  - basis: bundled-observed
    constraint: 24.15.0
    source: https://downloads.scratch.mit.edu/desktop/Scratch%203.32.1.dmg
    target: runtime/nodejs
    usage: possible
  - basis: bundled-observed
    constraint: "*"
    source: https://downloads.scratch.mit.edu/desktop/Scratch%203.32.1.dmg
    target: tool/boringssl
    usage: possible
---

The reviewed Scratch 3 Mac package includes Node.js and BoringSSL. Which library handles each connection and which TLS groups it offers remain unverified.
