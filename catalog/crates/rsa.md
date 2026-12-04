---
schema_version: 3
description: Pure Rust RSA implementation.
description_source: https://crates.io/api/v1/crates/rsa
latest_known_version: 0.10.0
latest_known_version_source: https://crates.io/api/v1/crates/rsa
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/rsa
id: "rsa"
name: "rsa"
kind: "package"
ecosystem: "crates"
vendor: "RustCrypto"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "not-pq"
  since_version: null
  algorithm: "RSA"
  note: "RustCrypto implements RSA encryption and signature schemes from PKCS #1."
  sources:
    - url: "https://raw.githubusercontent.com/RustCrypto/RSA/master/README.md"
      title: "RustCrypto RSA README"
      published: null
      accessed: "2026-12-03"
      quote: "A portable RSA implementation in pure Rust, with encryption and signature schemes"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: "RSA"
  note: "RustCrypto implements RSA encryption and signature schemes from PKCS #1."
  sources:
    - url: "https://raw.githubusercontent.com/RustCrypto/RSA/master/README.md"
      title: "RustCrypto RSA README"
      published: null
      accessed: "2026-12-03"
      quote: "A portable RSA implementation in pure Rust, with encryption and signature schemes"
summary: "Review the package’s key exchange and signature paths where it is used."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: primitive-api
scope_sources:
  - url: https://raw.githubusercontent.com/RustCrypto/RSA/master/README.md
    title: RustCrypto RSA README
    published: null
    accessed: '2026-12-03'
    quote: A portable RSA implementation in pure Rust, with encryption and signature schemes
    id: key-exchange-1
  - url: https://raw.githubusercontent.com/RustCrypto/RSA/master/README.md
    title: RustCrypto RSA README
    published: null
    accessed: '2026-12-03'
    quote: A portable RSA implementation in pure Rust, with encryption and signature schemes
    id: signatures-1
scopes:
  - id: primitive-api
    label: Local public-key cryptography APIs
    operation: primitive-api
    plane: data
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
        note: 'RustCrypto implements RSA encryption and signature schemes from PKCS #1.'
        basis: primary
        since_version: null
        algorithm: RSA
        source_refs:
          - key-exchange-1
      - role: local
        capability: signatures
        status: not-pq
        note: 'RustCrypto implements RSA encryption and signature schemes from PKCS #1.'
        basis: primary
        since_version: null
        algorithm: RSA
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: unreviewed
      signatures: unreviewed
    requirements: []
---

Review the package’s key exchange and signature paths where it is used.
