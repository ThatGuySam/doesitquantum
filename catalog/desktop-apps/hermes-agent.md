---
schema_version: 3
description: "Hermes Agent is an AI assistant that remembers preferences and turns tasks into reusable skills."
description_source: https://raw.githubusercontent.com/NousResearch/hermes-agent/1f33c0952831bae29d1060b46c7f9d3873edead4/README.md
latest_known_version: 2026.8192.2543.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9N0866FS04W8%2C9PFGJ25JL6X3%2C9NR5B8GVVM13%2C9PGJGD53TN86%2C9PD0CD1VSZNG%2C9PMXK8CZC7KR%2C9N84P5R9V32W%2C9PD9N7GXC2B7%2C9PG6VWGV9454%2C9NZJNDTLVKR1&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9PMXK8CZC7KR
distributions:
  - platform: windows
    store: microsoft-store
    id: 9PMXK8CZC7KR
    url: https://apps.microsoft.com/detail/9PMXK8CZC7KR?hl=en-US&gl=US
id: hermes-agent
name: Hermes Agent
kind: app
ecosystem: desktop-apps
vendor: Nous Research Inc.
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
summary: The Hermes Agent desktop manifest lists Electron. The TLS provider and key exchange used for individual requests remain unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.microsoft.com/detail/9PMXK8CZC7KR?hl=en-US&gl=US
priority: high
dependencies:
  - target: tool/electron
    constraint: Electron 44 desktop client requests handled by Chromium in the documented Store build line
    usage: possible
    phase: runtime
    source: https://raw.githubusercontent.com/NousResearch/hermes-agent/v1.0.0/apps/desktop/package.json
    basis: declared
---

The Hermes Agent desktop manifest lists Electron. The TLS provider and key exchange used for individual requests remain unverified.
