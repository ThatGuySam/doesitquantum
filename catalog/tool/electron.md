---
schema_version: 3
description: Electron uses Chromium networking for electron.net and renderer HTTPS requests.
description_source: https://www.electronjs.org/docs/latest/api/net
latest_known_version: v45.8.2
latest_known_version_source: https://github.com/electron/electron/releases.atom
latest_known_version_checked: 2026-12-18
status_changed: 2026-12-10
applicability:
  value: applicable
  reason_code: direct
  reason: Electron uses Chromium networking for electron.net and renderer HTTPS requests.
aliases: []
id: electron
name: Electron application runtime
kind: software
ecosystem: tool
vendor: OpenJS Foundation
parent: null
uses_public_key_crypto: indirect
key_exchange:
  status: unknown
  algorithm: null
  note: "Electron 45.8.2 bundles Chromium 156.0.8078.159. The selected TLS configuration and peer determine the result."
  since_version: null
  sources:
    - url: https://www.electronjs.org/docs/latest/api/net
      title: Electron application runtime upstream source
      published: null
      accessed: 2026-12-10
      quote: uses Chromium's native networking library
    - url: https://github.com/electron/electron/releases/tag/v45.7.0
      title: "Electron 45.7.0 release notes"
      published: null
      accessed: "2026-12-12"
      quote: "Release Notes for v45.7.0"
    - url: https://github.com/electron/electron/releases/tag/v45.8.2
      title: "Electron 45.8.2 release notes"
      published: null
      accessed: "2026-12-21"
      quote: "Updated Chromium to 156.0.8078.159."
signatures:
  status: unknown
  algorithm: null
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://www.electronjs.org/docs/latest/api/net
      title: Electron application runtime upstream source
      published: null
      accessed: 2026-12-10
      quote: uses Chromium's native networking library
summary: Electron uses Chromium networking for electron.net and renderer HTTPS requests.
last_verified: 2026-12-21
confidence: primary
dependencies:
  - target: tool/chromium
    basis: declared
    phase: runtime
    usage: possible
    constraint: Chromium line bundled with the installed Electron build, for electron.net and renderer HTTPS
    source: https://www.electronjs.org/docs/latest/api/net
---

Electron uses Chromium networking for electron.net and renderer HTTPS requests.
