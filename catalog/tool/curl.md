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
  status: "unknown"
  since_version: null
  algorithm: null
  note: "inherits from: openssl, gnutls, wolfssl, mbedtls, schannel or rustls; the distribution build chooses the backend."
  sources:
    - url: "https://curl.se/docs/ssl-compared.html"
      title: "curl - SSL libraries compared"
      published: null
      accessed: "2026-12-03"
      quote: "OpenSSL[1] GnuTLS wolfSSL mbedTLS Schannel rustls"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "The release’s TLS signature selection and matching credentials were not established."
  sources: []
summary: "Read curl -V to identify the TLS backend before assigning a default."
last_verified: "2026-12-03"
confidence: "unverified"
---

Read curl -V to identify the TLS backend before assigning a default.
