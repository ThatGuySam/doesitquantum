---
schema_version: 3
description: A simple, secure, and modern encryption library.
description_source: https://crates.io/api/v1/crates/age
latest_known_version: 0.13.0
latest_known_version_source: https://crates.io/api/v1/crates/age
latest_known_version_checked: 2026-12-04
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/age
id: "age"
name: age (Rust crate)
kind: "package"
ecosystem: "crates"
vendor: "str4d"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  requires:
    - api-call
  status: "pq-opt-in"
  since_version: "0.12.0"
  algorithm: "ML-KEM-768 with P-256 and X-Wing"
  note: "The first tagged recipient was encryption-only. Version 0.13.0 adds native X-Wing recipients and identities. Classical APIs remain enabled by default in that library release."
  sources:
    - url: "https://github.com/str4d/rage/releases/tag/v0.12.0"
      title: "str4d/rage v0.12.0 release notes"
      published: "2026-07-13"
      accessed: "2026-12-03"
      quote: "age::tagpq::Recipient"
    - url: "https://github.com/str4d/rage/releases/tag/v0.13.0"
      title: "rage and age 0.13.0 release notes"
      published: "2026-12-01"
      accessed: "2026-12-03"
      quote: "Support for new native age recipient types: age::pq::{Identity, Recipient}"
signatures:
  status: "not-applicable"
  since_version: null
  algorithm: null
  note: ""
  sources:
    - url: "https://crates.io/api/v1/crates/age"
      title: "crates.io publisher metadata for age"
      published: null
      accessed: "2026-12-03"
      quote: "A simple, secure, and modern encryption library."
summary: "The age Rust crate supports tagged post-quantum recipients from 0.12.0 and native X-Wing recipients and identities from 0.13.0."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://github.com/str4d/rage/releases/tag/v0.12.0
    title: str4d/rage v0.12.0 release notes
    published: '2026-07-13'
    accessed: '2026-12-03'
    quote: age::tagpq::Recipient
    id: key-exchange-1
  - url: https://github.com/str4d/rage/releases/tag/v0.13.0
    title: rage and age 0.13.0 release notes
    published: '2026-12-01'
    accessed: '2026-12-03'
    quote: 'Support for new native age recipient types: age::pq::{Identity, Recipient}'
    id: key-exchange-2
  - url: https://crates.io/api/v1/crates/age
    title: crates.io publisher metadata for age
    published: null
    accessed: '2026-12-03'
    quote: A simple, secure, and modern encryption library.
    id: signatures-1
  - id: registry-1
    url: https://index.crates.io/3/a/age
    title: age 0.13.0 registry dependency declaration
    quote: '"name":"ml-kem","req":"^0.3"'
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://index.crates.io/3/a/age
    title: age 0.13.0 registry dependency declaration
    quote: '"name":"x25519-dalek","req":"^3"'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: file-encryption
    label: age Rust file encryption
    operation: file-encryption
    plane: at-rest
    applies_when: The application encrypts a file for a tagged post-quantum recipient or uses a native X-Wing recipient or identity.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - registry-1
      - registry-2
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: The first tagged recipient was encryption-only. Version 0.13.0 adds native X-Wing recipients and identities. Classical APIs remain enabled by default in that library release.
        basis: primary
        since_version: 0.12.0
        algorithm: ML-KEM-768 with P-256 and X-Wing
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: local
        capability: signatures
        status: not-applicable
        note: The recipient API encrypts files without signing them.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: partial
      signatures: unreviewed
    requirements:
      - id: requirement-1
        role: local
        capability: key_exchange
        group: ml-kem
        target: crates/ml-kem
        version_constraint: ^0.3
        applies_when: The selected recipient uses ML-KEM for the post-quantum part of file encryption.
        feature: ML-KEM implementation used by the PQ recipient path
        source_refs:
          - registry-1
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.13.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: local
        capability: key_exchange
        group: x25519-dalek
        target: crates/x25519-dalek
        version_constraint: ^3
        applies_when: The application selects an X-Wing recipient, which uses X25519 alongside ML-KEM-768.
        feature: X25519 component of the hybrid recipient construction
        source_refs:
          - registry-2
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.13.0 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: crates/aes
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/aes-gcm
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/age-core
    constraint: ^0.13
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/base64
    constraint: ^0.23
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/base64ct
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/bcrypt-pbkdf
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/bech32
    constraint: ^0.12
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/blowfish
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/cbc
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/chacha20poly1305
    constraint: ^0.11
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/cipher
    constraint: ^0.5
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/console
    constraint: ^0.16
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/cookie-factory
    constraint: ^0.3.1
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/criterion
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: build
  - target: crates/criterion-cycles-per-byte
    constraint: ^0.6
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: build
  - target: crates/ctr
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/curve25519-dalek
    constraint: ^5
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/flate2
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: build
  - target: crates/futures
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/futures-test
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: build
  - target: crates/hex
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: build
  - target: crates/hkdf
    constraint: ^0.13
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/hmac
    constraint: ^0.13
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/hpke
    constraint: ^0.15.2
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/i18n-embed
    constraint: ^0.16
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/i18n-embed
    constraint: ^0.16
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: build
  - target: crates/i18n-embed-fl
    constraint: ^0.10
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/is-terminal
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/memchr
    constraint: ^2.5
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/ml-kem
    constraint: ^0.3
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/nom
    constraint: ^8
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/num-traits
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/p256
    constraint: ^0.14
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/pin-project
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/pinentry
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/pprof
    constraint: ^0.15
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: build
  - target: crates/proptest
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.10
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/rpassword
    constraint: ^7
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/rsa
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/rust-embed
    constraint: ^8
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/salsa20
    constraint: ^0.11
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/scrypt
    constraint: ^0.12
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/sha2
    constraint: ^0.11
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/sha3
    constraint: ^0.12
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/subtle
    constraint: ^2.6
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/test-case
    constraint: ^3
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: build
  - target: crates/tokio
    constraint: ^1
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: build
  - target: crates/web-sys
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/which
    constraint: ^8
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/wsl
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/x25519-dalek
    constraint: ^3
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/3/a/age
    basis: declared
    phase: runtime
---

The age Rust crate supports tagged post-quantum recipients from 0.12.0 and native X-Wing recipients and identities from 0.13.0.
