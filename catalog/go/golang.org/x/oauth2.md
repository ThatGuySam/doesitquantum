---
schema_version: 1
id: "golang.org/x/oauth2"
name: "golang.org/x/oauth2"
kind: "package"
ecosystem: "go"
vendor: "Go project"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "Inherits from Go net/http and crypto/tls."
  sources:
    - url: "https://github.com/golang/oauth2/blob/0f01e8215572819016fac21b005f5f32ba407798/README.md"
      title: "golang/oauth2 README.md"
      published: null
      accessed: "2026-12-03"
      quote: "oauth2 package contains a client implementation for OAuth 2.0 spec."
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The JWT assertion path uses classical RSA SHA-256."
  sources:
    - url: "https://raw.githubusercontent.com/golang/oauth2/master/jwt/jwt.go"
      title: "raw.githubusercontent.com · jwt.go"
      published: null
      accessed: "2026-12-03"
      quote: "RS256"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Review the package’s key exchange and signature paths where it is used.
