---
schema_version: 3
description: Promise based HTTP client for the browser and node.js.
description_source: https://registry.npmjs.org/axios/latest
latest_known_version: 1.22.0
latest_known_version_source: https://registry.npmjs.org/axios/latest
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: dependency
  reason: The product uses network or public-key operations supplied by another component.
aliases: []
registry: npm/axios
id: "axios"
name: "axios"
kind: "package"
ecosystem: "npm"
vendor: "axios"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The Node adapter uses Node HTTPS. Browser and custom adapters have separate TLS behavior."
  sources:
    - url: "https://raw.githubusercontent.com/axios/axios/v1.x/lib/adapters/http.js"
      title: "Axios Node HTTP adapter source"
      published: null
      accessed: "2026-12-03"
      quote: "import https from 'https';"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The Node adapter uses Node HTTPS. Browser and custom adapters have separate TLS behavior."
  sources:
    - url: "https://raw.githubusercontent.com/axios/axios/v1.x/lib/adapters/http.js"
      title: "Axios Node HTTP adapter source"
      published: null
      accessed: "2026-12-03"
      quote: "import https from 'https';"
summary: "Check Node.js HTTPS agents or browser TLS for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
---

Check Node.js HTTPS agents or browser TLS for the effective algorithms.
