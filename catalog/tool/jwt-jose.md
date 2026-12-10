---
schema_version: 3
description: JOSE defines formats for signing and encrypting JSON data.
description_source: https://www.ietf.org/archive/id/draft-ietf-jose-hpke-pq-pqt-02.html
latest_known_version: null
latest_known_version_source: null
latest_known_version_checked: null
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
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
    - url: "https://www.iana.org/assignments/jose"
      title: "JSON Object Signing and Encryption (JOSE)"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA-44 as described in US NIST FIPS 204 alg Optional"
summary: "Check the JWS algorithm allowlist and the JWE key-management algorithm separately."
last_verified: "2026-12-09"
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://www.ietf.org/archive/id/draft-ietf-jose-hpke-pq-pqt-02.html
    title: JOSE HPKE PQ & PQ/T Algorithm Registrations
    published: null
    accessed: '2026-12-03'
    quote: These algorithms combine ML-KEM with a traditional elliptic curve algorithm
    id: key-exchange-1
  - url: https://www.iana.org/assignments/jose
    title: JSON Object Signing and Encryption (JOSE)
    published: null
    accessed: '2026-12-03'
    quote: ML-DSA-44 as described in US NIST FIPS 204 alg Optional
    id: signatures-1
scopes:
  - id: token-signing
    label: JOSE message signing format
    operation: token-signing
    plane: data
    applies_when: The named JOSE specification using an explicitly chosen ML-DSA signature algorithm. JWE key management is separate.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: RFC 9964 adds optional JWS algorithms.
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Check the JWS algorithm allowlist and the JWE key-management algorithm separately.
