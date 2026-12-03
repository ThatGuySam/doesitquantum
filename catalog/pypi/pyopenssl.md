---
schema_version: 1
id: "pyopenssl"
name: "pyopenssl"
kind: "package"
ecosystem: "pypi"
vendor: "pyca"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: null
  algorithm: "X25519MLKEM768"
  note: "The linked OpenSSL 3.5 TLS defaults apply if the application leaves them intact."
  sources:
    - url: "https://raw.githubusercontent.com/openssl/openssl/openssl-3.5.0/NEWS.md"
      title: "raw.githubusercontent.com · NEWS.md"
      published: null
      accessed: "2026-12-03"
      quote: "The default TLS keyshares have been changed to offer X25519MLKEM768"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "TLS certificate support depends on the loaded OpenSSL and how its credentials were built."
  sources:
    - url: "https://www.pyopenssl.org/en/latest/api/ssl.html"
      title: "www.pyopenssl.org · ssl.html"
      published: null
      accessed: "2026-12-03"
      quote: "Context"
summary: "Check the recorded algorithm, minimum version and provider for the feature you use."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the recorded algorithm, minimum version and provider for the feature you use.
