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
  status: unknown
  since_version: null
  algorithm: null
  note: JWS covers digital signatures and MACs. JWE separately defines key management, and the PQ HPKE algorithm registration remains an Internet-Draft. No stable implementation with these JWE identifiers was verified. The signing scope has no key exchange.
  sources:
    - url: https://www.rfc-editor.org/rfc/rfc7515.txt
      title: IETF RFC 7515 — JSON Web Signature
      published: null
      accessed: 2026-12-11
      quote: signatures or Message Authentication Codes (MACs) using JSON-based data structures.
    - url: https://datatracker.ietf.org/doc/draft-ietf-jose-hpke-pq-pqt/
      title: IETF JOSE HPKE PQ & PQ/T Algorithm Registrations
      published: null
      accessed: 2026-12-11
      quote: This document registers Post-Quantum (PQ) and Post-Quantum/ Traditional (PQ/T) hybrid algorithm identifiers
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: null
  algorithm: "ML-DSA"
  note: "RFC 9964 adds optional JWS algorithms. In jose 6.3.1, select the ML-DSA identifier and use a matching signing key on a compatible runtime."
  sources:
    - url: "https://www.iana.org/assignments/jose"
      title: "JSON Object Signing and Encryption (JOSE)"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA-44 as described in US NIST FIPS 204 alg Optional"
    - url: "https://raw.githubusercontent.com/panva/jose/v6.3.1/src/key/generate_key_pair.ts"
      title: "jose 6.3.1 explicit ML-DSA key generation"
      published: null
      accessed: "2026-12-28"
      quote: "const { publicKey, privateKey } = await jose.generateKeyPair('ML-DSA-44')"
    - url: "https://raw.githubusercontent.com/panva/jose/v6.3.1/src/lib/jws_algorithms.ts"
      title: "jose 6.3.1 JWS algorithm registry"
      published: null
      accessed: "2026-12-28"
      quote: "'ML-DSA-44': mldsa(44),\n  'ML-DSA-65': mldsa(65),\n  'ML-DSA-87': mldsa(87),"
summary: JWS supports optional post-quantum signatures under RFC 9964. JWE key management is separate and requires its own algorithm assessment.
last_verified: 2026-12-11
confidence: "primary"
headline_scope: token-signing
scope_sources:
  - url: https://www.ietf.org/archive/id/draft-ietf-jose-hpke-pq-pqt-02.html
    title: JOSE HPKE PQ & PQ/T Algorithm Registrations
    published: null
    accessed: 2026-12-03
    quote: These algorithms combine ML-KEM with a traditional elliptic curve algorithm
    id: key-exchange-1
  - url: https://www.iana.org/assignments/jose
    title: JSON Object Signing and Encryption (JOSE)
    published: null
    accessed: 2026-12-03
    quote: ML-DSA-44 as described in US NIST FIPS 204 alg Optional
    id: signatures-1
  - id: search-key-exchange-1
    url: https://www.rfc-editor.org/rfc/rfc7515.txt
    title: IETF RFC 7515 — JSON Web Signature
    published: null
    accessed: 2026-12-11
    quote: signatures or Message Authentication Codes (MACs) using JSON-based data structures.
  - id: "signatures-setup"
    url: "https://raw.githubusercontent.com/panva/jose/v6.3.1/src/key/generate_key_pair.ts"
    title: "jose 6.3.1 explicit ML-DSA key generation"
    published: null
    accessed: "2026-12-28"
    quote: "const { publicKey, privateKey } = await jose.generateKeyPair('ML-DSA-44')"
  - id: "signatures-setup-2"
    url: "https://raw.githubusercontent.com/panva/jose/v6.3.1/src/lib/jws_algorithms.ts"
    title: "jose 6.3.1 JWS algorithm registry"
    published: null
    accessed: "2026-12-28"
    quote: "'ML-DSA-44': mldsa(44),\n  'ML-DSA-65': mldsa(65),\n  'ML-DSA-87': mldsa(87),"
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
      - search-key-exchange-1
    claims:
      - role: local
        capability: signatures
        status: pq-opt-in
        note: "RFC 9964 adds optional JWS algorithms. In jose 6.3.1, select the ML-DSA identifier and use a matching signing key on a compatible runtime."
        basis: primary
        since_version: null
        algorithm: ML-DSA
        source_refs:
          - signatures-1
          - signatures-setup
          - signatures-setup-2
      - role: local
        capability: key_exchange
        status: not-applicable
        note: JWS applies signatures or MACs to a payload. Key management belongs to JWE.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - search-key-exchange-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

JWS supports optional post-quantum signatures under RFC 9964. JWE key management is separate and requires its own algorithm assessment.
