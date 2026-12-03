---
schema_version: 1
id: "node-http"
name: "Node.js node:http"
kind: "server"
ecosystem: "server"
vendor: "Node.js"
parent: null
uses_public_key_crypto: "no"
key_exchange:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "The plain HTTP server has no TLS handshake."
  sources:
    - url: "https://nodejs.org/api/https.html"
      title: "HTTPS | Node.js v26.14.0 Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "HTTPS is the HTTP protocol over TLS/SSL. In Node.js this is implemented as a separate module."
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: "The plain HTTP server has no TLS certificate."
  sources:
    - url: "https://nodejs.org/api/https.html"
      title: "HTTPS | Node.js v26.14.0 Documentation"
      published: null
      accessed: "2026-12-03"
      quote: "HTTPS is the HTTP protocol over TLS/SSL. In Node.js this is implemented as a separate module."
summary: "Use node:https or inspect the proxy that terminates TLS."
last_verified: "2026-12-03"
confidence: "primary"
---

Use node:https or inspect the proxy that terminates TLS.
