---
schema_version: 1
id: "httpx"
name: "httpx"
kind: "package"
ecosystem: "pypi"
vendor: "encode"
parent: null
uses_public_key_crypto: "indirect"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "HTTPX uses a Python SSL context. The linked OpenSSL version, peer and certificate determine the negotiated protection."
  sources:
    - url: "https://raw.githubusercontent.com/encode/httpx/master/docs/advanced/ssl.md"
      title: "HTTPX SSL documentation source"
      published: null
      accessed: "2026-12-03"
      quote: "ctx = ssl.create_default_context(cafile=certifi.where())"
signatures:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "HTTPX uses a Python SSL context. The linked OpenSSL version, peer and certificate determine the negotiated protection."
  sources:
    - url: "https://raw.githubusercontent.com/encode/httpx/master/docs/advanced/ssl.md"
      title: "HTTPX SSL documentation source"
      published: null
      accessed: "2026-12-03"
      quote: "ctx = ssl.create_default_context(cafile=certifi.where())"
summary: "Check httpcore and Python ssl for the effective algorithms."
last_verified: "2026-12-03"
confidence: "primary"
---

Check httpcore and Python ssl for the effective algorithms.
