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
name: rsa (Rust crate)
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
summary: "RustCrypto’s rsa crate implements RSA encryption and signatures using the classical PKCS #1 schemes."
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
    applies_when: The application calls the rsa crate to encrypt data, sign a message or verify an RSA signature.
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
dependencies:
  - target: crates/base64ct
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: build
  - target: crates/const-oid
    constraint: ^0.10
    usage: runtime
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: runtime
  - target: crates/crypto-bigint
    constraint: ^0.7.11
    usage: runtime
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: runtime
  - target: crates/crypto-common
    constraint: ^0.2
    usage: runtime
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: runtime
  - target: crates/crypto-primes
    constraint: ^0.7
    usage: runtime
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: runtime
  - target: crates/digest
    constraint: ^0.11
    usage: runtime
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: runtime
  - target: crates/hex
    constraint: ^0.4.3
    usage: possible
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: build
  - target: crates/hex-literal
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: build
  - target: crates/hmac
    constraint: ^0.13
    usage: runtime
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: runtime
  - target: crates/pkcs1
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: runtime
  - target: crates/pkcs8
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: runtime
  - target: crates/proptest
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: build
  - target: crates/rand_core
    constraint: ^0.10
    usage: runtime
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: runtime
  - target: crates/rand_core
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: build
  - target: crates/rstest
    constraint: ^0.28
    usage: possible
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: build
  - target: crates/serde
    constraint: ^1.0.184
    usage: possible
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: both
  - target: crates/serde_json
    constraint: ^1.0.138
    usage: possible
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: build
  - target: crates/serde_test
    constraint: ^1.0.89
    usage: possible
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: build
  - target: crates/serdect
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: runtime
  - target: crates/sha1
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: both
  - target: crates/sha2
    constraint: ^0.11
    usage: runtime
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: runtime
  - target: crates/sha3
    constraint: ^0.12
    usage: possible
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: build
  - target: crates/signature
    constraint: ^3
    usage: runtime
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: runtime
  - target: crates/spki
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1.8
    usage: runtime
    source: https://index.crates.io/3/r/rsa
    basis: declared
    phase: runtime
---

RustCrypto’s rsa crate implements RSA encryption and signatures using the classical PKCS #1 schemes.
