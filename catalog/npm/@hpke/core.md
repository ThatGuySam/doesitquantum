---
schema_version: 1
id: "@hpke/core"
name: "@hpke/core"
kind: "package"
ecosystem: "npm"
vendor: "dajiaji"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-KEM and X-Wing"
  note: "The core API accepts KEM extension modules that supply these algorithms."
  sources:
    - url: "https://raw.githubusercontent.com/dajiaji/hpke-js/main/README.md"
      title: "raw.githubusercontent.com · README.md"
      published: null
      accessed: "2026-12-03"
      quote: "@hpke/hybridkem-x-wing"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://registry.npmjs.org/@hpke%2Fcore/latest"
      title: "npm publisher metadata for @hpke/core"
      published: null
      accessed: "2026-12-03"
      quote: "A Hybrid Public Key Encryption (HPKE) core module for various JavaScript runtimes"
summary: "Use a compatible HPKE extension to select a post-quantum KEM."
last_verified: "2026-12-03"
confidence: "primary"
---

Use a compatible HPKE extension to select a post-quantum KEM.
