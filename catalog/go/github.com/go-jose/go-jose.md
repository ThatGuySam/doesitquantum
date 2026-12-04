---
schema_version: 2
id: "github.com/go-jose/go-jose"
name: "github.com/go-jose/go-jose"
kind: "package"
ecosystem: "go"
vendor: "go-jose"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "This catalog entry covers the legacy module path with classical JWE key management."
  sources:
    - url: "https://raw.githubusercontent.com/go-jose/go-jose/v3.0.4/shared.go"
      title: "raw.githubusercontent.com · shared.go"
      published: null
      accessed: "2026-12-03"
      quote: "RSA-OAEP"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "This catalog entry covers the legacy module path. The ML-DSA release is on v4."
  sources:
    - url: "https://raw.githubusercontent.com/go-jose/go-jose/v3.0.4/shared.go"
      title: "raw.githubusercontent.com · shared.go"
      published: null
      accessed: "2026-12-03"
      quote: "RSASSA-PKCS-v1.5"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://raw.githubusercontent.com/go-jose/go-jose/v3.0.4/shared.go
    title: raw.githubusercontent.com · shared.go
    published: null
    accessed: '2026-12-03'
    quote: RSA-OAEP
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/go-jose/go-jose/v3.0.4/shared.go
    title: raw.githubusercontent.com · shared.go
    published: null
    accessed: '2026-12-03'
    quote: RSASSA-PKCS-v1.5
    id: signatures-1
scopes:
  - id: file-encryption
    label: Local JOSE encryption and signatures
    operation: file-encryption
    plane: at-rest
    applies_when: Review the package’s key exchange and signature paths where it is used.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - signatures-1
    claims:
      - role: local
        capability: key_exchange
        status: not-pq
        note: This catalog entry covers the legacy module path with classical JWE key management.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: This catalog entry covers the legacy module path. The ML-DSA release is on v4.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Review the package’s key exchange and signature paths where it is used.
