---
schema_version: 3
description: Electron uses Chromium networking for electron.net and renderer HTTPS requests.
description_source: https://www.electronjs.org/docs/latest/api/net
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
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
  note: The selected TLS configuration and peer determine the result.
  since_version: null
  sources:
    - url: https://www.electronjs.org/docs/latest/api/net
      title: Electron application runtime upstream source
      published: null
      accessed: 2026-12-10
      quote: uses Chromium's native networking library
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
last_verified: 2026-12-10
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
