---
schema_version: 1
id: "jwt-jose"
name: "JWT / JOSE"
kind: "protocol"
ecosystem: "tool"
vendor: "IETF"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "unknown"
  since_version: null
  algorithm: null
  note: "JWS only signs; optional ML-KEM and hybrid JWE HPKE identifiers are still draft registrations, with shipped use unverified."
  sources:
    - url: "https://www.ietf.org/archive/id/draft-ietf-jose-hpke-pq-pqt-02.html"
      title: "JOSE HPKE PQ & PQ/T Algorithm Registrations"
      published: null
      accessed: "2026-12-03"
      quote: "These algorithms combine ML-KEM with a traditional elliptic curve algorithm"
signatures:
  status: "pq-opt-in"
  since_version: null
  algorithm: "ML-DSA"
  note: "RFC 9964 adds optional JWS algorithms."
  sources:
    - url: "https://www.iana.org/assignments/jose/jose.xhtml"
      title: "JSON Object Signing and Encryption (JOSE)"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA-44 as described in US NIST FIPS 204 alg Optional"
summary: "Check the JWS algorithm allowlist and the JWE key-management algorithm separately."
last_verified: "2026-12-03"
confidence: "primary"
---

Check the JWS algorithm allowlist and the JWE key-management algorithm separately.
