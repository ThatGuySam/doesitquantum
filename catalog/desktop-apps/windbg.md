---
schema_version: 3
description: "WinDbg helps developers inspect Windows processes and diagnose application crashes."
description_source: https://raw.githubusercontent.com/MicrosoftDocs/windows-driver-docs/c343c1b0189377683c213e229ac677455c0b93bc/windows-driver-docs-pr/debugger/getting-started-with-windbg.md
latest_known_version: 1.2612.1001.0
latest_known_version_source: https://displaycatalog.mp.microsoft.com/v7.0/products?bigIds=9N0866FS04W8%2C9PFGJ25JL6X3%2C9NR5B8GVVM13%2C9PGJGD53TN86%2C9PD0CD1VSZNG%2C9PMXK8CZC7KR%2C9N84P5R9V32W%2C9PD9N7GXC2B7%2C9PG6VWGV9454%2C9NZJNDTLVKR1&market=US&languages=en-us
latest_known_version_checked: 2026-12-10
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: unreviewed
  reason: The app's network and cryptographic operations have not been reviewed yet.
aliases: []
registry: microsoft-store/9PGJGD53TN86
distributions:
  - platform: windows
    store: microsoft-store
    id: 9PGJGD53TN86
    url: https://apps.microsoft.com/detail/9PGJGD53TN86?hl=en-US&gl=US
id: windbg
name: WinDbg
kind: app
ecosystem: desktop-apps
vendor: Microsoft Corporation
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
summary: WinDbg can download symbols from a configured server. For HTTPS requests, its use of Schannel and its key exchange and signature algorithms remain unverified.
last_verified: 2026-12-10
confidence: unverified
upstream_url: https://apps.microsoft.com/detail/9PGJGD53TN86?hl=en-US&gl=US
priority: high
dependencies:
  - target: tool/schannel
    constraint: Possible system TLS when native WinDbg retrieves symbols from an HTTPS symbol server.
    basis: inferred
    usage: possible
    phase: runtime
    source: https://learn.microsoft.com/en-us/windows-hardware/drivers/debugger/using-a-symbol-server
---

WinDbg can download symbols from a configured server. For HTTPS requests, its use of Schannel and its key exchange and signature algorithms remain unverified.
