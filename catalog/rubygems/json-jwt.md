---
schema_version: 1
id: "json-jwt"
name: "json-jwt"
kind: "package"
ecosystem: "rubygems"
vendor: "nov"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The released JWE key management path uses conventional RSA or symmetric algorithms."
  sources:
    - url: "https://raw.githubusercontent.com/nov/json-jwt/master/lib/json/jwe.rb"
      title: "raw.githubusercontent.com · jwe.rb"
      published: null
      accessed: "2026-12-03"
      quote: "when :'RSA-OAEP'"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The released JWS selection supports classical and symmetric algorithms."
  sources:
    - url: "https://raw.githubusercontent.com/nov/json-jwt/master/lib/json/jws.rb"
      title: "raw.githubusercontent.com · jws.rb"
      published: null
      accessed: "2026-12-03"
      quote: "[:RS256, :RS384, :RS512]"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "unverified"
---

Review the package’s key exchange and signature paths where it is used.
