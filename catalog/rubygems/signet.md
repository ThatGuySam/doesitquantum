---
schema_version: 1
id: "signet"
name: "signet"
kind: "package"
ecosystem: "rubygems"
vendor: "googleapis"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from the configured Ruby HTTPS transport."
  sources:
    - url: "https://rubygems.org/api/v1/gems/signet.json"
      title: "RubyGems publisher metadata for signet"
      published: null
      accessed: "2026-12-03"
      quote: "Signet is an OAuth 1.0 / OAuth 2.0 implementation."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "JWT assertions choose RSA or HMAC."
  sources:
    - url: "https://raw.githubusercontent.com/googleapis/signet/main/lib/signet/oauth_2/client.rb"
      title: "raw.githubusercontent.com · client.rb"
      published: null
      accessed: "2026-12-03"
      quote: "Either private key for RSA or string for HMAC algorithm"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Review the package’s key exchange and signature paths where it is used.
