---
schema_version: 1
id: "@peculiar/webcrypto"
name: "@peculiar/webcrypto"
kind: "package"
ecosystem: "npm"
vendor: "PeculiarVentures"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The published polyfill lists classical asymmetric providers. Native Web Crypto capabilities can differ."
  sources:
    - url: "https://raw.githubusercontent.com/PeculiarVentures/webcrypto/master/src/subtle.ts"
      title: "raw.githubusercontent.com · subtle.ts"
      published: null
      accessed: "2026-12-03"
      quote: "this.providers.set(new EcdsaProvider());"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The published polyfill lists classical asymmetric providers. Native Web Crypto capabilities can differ."
  sources:
    - url: "https://raw.githubusercontent.com/PeculiarVentures/webcrypto/master/src/subtle.ts"
      title: "raw.githubusercontent.com · subtle.ts"
      published: null
      accessed: "2026-12-03"
      quote: "this.providers.set(new EcdsaProvider());"
summary: "The reviewed polyfill registers classical asymmetric providers."
last_verified: "2026-12-03"
confidence: "primary"
---

The reviewed polyfill registers classical asymmetric providers.
