---
schema_version: 1
id: "curl"
name: "curl / libcurl"
kind: "app"
ecosystem: "tool"
vendor: "curl Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "needs-info"
  since_version: null
  algorithm: null
  note: "The selected libcurl TLS backend and version determine the available groups and which are preferred."
  sources:
    - url: "https://curl.se/libcurl/c/tls-options.html"
      title: "libcurl TLS backend support"
      published: null
      accessed: "2026-12-03"
      quote: "libcurl can use different TLS backends, selected at both build-time and runtime."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The selected libcurl TLS backend, peer and credentials determine TLS authentication."
  sources:
    - url: "https://curl.se/libcurl/c/tls-options.html"
      title: "libcurl TLS backend support"
      published: null
      accessed: "2026-12-03"
      quote: "libcurl can use different TLS backends, selected at both build-time and runtime."
summary: "Read curl -V to identify the TLS backend before assigning a default."
last_verified: "2026-12-03"
confidence: "primary"
---

Read curl -V to identify the TLS backend before assigning a default.
