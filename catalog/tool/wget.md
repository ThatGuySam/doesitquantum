---
schema_version: 1
id: "wget"
name: "GNU Wget"
kind: "app"
ecosystem: "tool"
vendor: "GNU Project"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "inherits from: gnutls or openssl; configure selects the backend."
  sources:
    - url: "https://raw.githubusercontent.com/mirror/wget/master/configure.ac"
      title: "raw.githubusercontent.com/mirror/wget/master/configure.ac"
      published: null
      accessed: "2026-12-03"
      quote: "GNU TLS is the default."
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Read wget --version and check the linked TLS library."
last_verified: "2026-12-03"
confidence: "unverified"
---

Read wget --version and check the linked TLS library.
