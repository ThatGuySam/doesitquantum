---
schema_version: 1
id: "authlib"
name: "authlib"
kind: "package"
ecosystem: "pypi"
vendor: "authlib"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Authlib’s bundled JWE key management list is classical or symmetric."
  sources:
    - url: "https://raw.githubusercontent.com/authlib/authlib/v1.9.11/authlib/jose/rfc7518/jwe_algs.py"
      title: "raw.githubusercontent.com · jwe_algs.py"
      published: null
      accessed: "2026-12-03"
      quote: "RSAES OAEP using default parameters"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "Authlib’s bundled JWS algorithm list is classical or symmetric."
  sources:
    - url: "https://raw.githubusercontent.com/authlib/authlib/v1.9.11/authlib/jose/rfc7518/jws_algs.py"
      title: "raw.githubusercontent.com · jws_algs.py"
      published: null
      accessed: "2026-12-03"
      quote: "RSAAlgorithm(256), # RS256"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
---

Review the package’s key exchange and signature paths where it is used.
