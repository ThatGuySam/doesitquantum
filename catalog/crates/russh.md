---
schema_version: 3
description: A client and server SSH library.
description_source: https://crates.io/api/v1/crates/russh
latest_known_version: 0.67.1
latest_known_version_source: https://index.crates.io/ru/ss/russh
latest_known_version_checked: 2026-12-23
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/russh
id: "russh"
name: "russh"
kind: "package"
ecosystem: "crates"
vendor: "Eugeny"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  status: "pq-default"
  since_version: "0.54.6"
  algorithm: "mlkem768x25519-sha256"
  note: "The first supported version lists the hybrid first in its safe default preference order."
  sources:
    - url: "https://docs.rs/crate/russh/0.54.6/source/src/negotiation.rs"
      title: "docs.rs · negotiation.rs"
      published: null
      accessed: "2026-12-03"
      quote: "const SAFE_KEX_ORDER: &[kex::Name] = &[ kex::MLKEM768X25519_SHA256,"
    - url: "https://github.com/Eugeny/russh/releases/tag/v0.54.6"
      title: "Eugeny/russh v0.54.6 release notes"
      published: "2025-11-24"
      accessed: "2026-12-03"
      quote: "Add ML-KEM post-quantum hybrid key exchange support"
signatures:
  status: "not-pq"
  since_version: null
  algorithm: null
  note: "The shipped SSH host key preferences list classical algorithms."
  sources:
    - url: "https://docs.rs/crate/russh/0.65.4/source/src/negotiation.rs"
      title: "docs.rs · negotiation.rs"
      published: null
      accessed: "2026-12-03"
      quote: "Algorithm::Ed25519, Algorithm::Ecdsa"
summary: "Russh 0.54.6 puts mlkem768x25519-sha256 first in its default SSH key exchange list. Its host key preferences remain classical."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: ssh
scope_sources:
  - url: https://docs.rs/crate/russh/0.54.6/source/src/negotiation.rs
    title: docs.rs · negotiation.rs
    published: null
    accessed: '2026-12-03'
    quote: 'const SAFE_KEX_ORDER: &[kex::Name] = &[ kex::MLKEM768X25519_SHA256,'
    id: key-exchange-1
  - url: https://github.com/Eugeny/russh/releases/tag/v0.54.6
    title: Eugeny/russh v0.54.6 release notes
    published: '2025-11-24'
    accessed: '2026-12-03'
    quote: Add ML-KEM post-quantum hybrid key exchange support
    id: key-exchange-2
  - url: https://docs.rs/crate/russh/0.65.4/source/src/negotiation.rs
    title: docs.rs · negotiation.rs
    published: null
    accessed: '2026-12-03'
    quote: Algorithm::Ed25519, Algorithm::Ecdsa
    id: signatures-1
  - id: registry-1
    url: https://index.crates.io/ru/ss/russh
    title: russh 0.65.4 registry dependency declaration
    quote: '"name":"ml-kem","req":"^0.3"'
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://index.crates.io/ru/ss/russh
    title: russh 0.65.4 registry dependency declaration
    quote: '"name":"ssh-key","req":"=0.7.0-rc.12"'
    published: null
    accessed: '2026-12-03'
scopes:
  - id: ssh
    label: Russh client and server SSH transport
    operation: ssh
    plane: data
    applies_when: Russh 0.54.6 or later using its documented hybrid-first SSH order with a compatible peer.
    roles:
      - client
      - server
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - registry-1
      - registry-2
    claims:
      - role: client
        capability: key_exchange
        status: pq-default
        note: The first supported version lists the hybrid first in its safe default preference order.
        basis: primary
        since_version: 0.54.6
        algorithm: mlkem768x25519-sha256
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: client
        capability: signatures
        status: not-pq
        note: The shipped SSH host key preferences list classical algorithms.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
      - role: server
        capability: key_exchange
        status: pq-default
        note: The first supported version lists the hybrid first in its safe default preference order.
        basis: primary
        since_version: 0.54.6
        algorithm: mlkem768x25519-sha256
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: server
        capability: signatures
        status: not-pq
        note: The shipped SSH host key preferences list classical algorithms.
        basis: primary
        since_version: null
        algorithm: null
        source_refs:
          - signatures-1
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: requirement-1
        role: client
        capability: key_exchange
        group: ml-kem
        target: crates/ml-kem
        version_constraint: ^0.3
        applies_when: Russh 0.54.6 or later using its documented hybrid-first SSH order with a compatible peer.
        feature: ML-KEM component of SSH hybrid exchange
        source_refs:
          - registry-1
          - key-exchange-1
          - key-exchange-2
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.65.4 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: client
        capability: signatures
        group: ssh-key
        target: crates/ssh-key
        version_constraint: =0.7.0-rc.12
        applies_when: Russh 0.54.6 or later using its documented hybrid-first SSH order with a compatible peer.
        feature: SSH key parsing and signature algorithms
        source_refs:
          - registry-2
        selection: selected
        evaluation:
          status: unresolved
          note: The 0.65.4 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: crates/aes
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/anyhow
    constraint: ^1.0.4
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: build
  - target: crates/aws-lc-rs
    constraint: ^1.16.2
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/bitflags
    constraint: ^2.0
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/block-padding
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/byteorder
    constraint: ^1.4
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/bytes
    constraint: ^1.7
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/cbc
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/cipher
    constraint: ^0.5.1
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/clap
    constraint: ^4
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: build
  - target: crates/criterion
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/crypto-bigint
    constraint: ^0.7.3
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/ctr
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/curve25519-dalek
    constraint: ^5
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/data-encoding
    constraint: ^2.3
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/delegate
    constraint: ^0.13
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/der
    constraint: ^0.8
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/des
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/digest
    constraint: ^0.11.0
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/ecdsa
    constraint: ^0.17
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/ed25519-dalek
    constraint: ^3
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/elliptic-curve
    constraint: ^0.14
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/enum_dispatch
    constraint: ^0.3.13
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/env_logger
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: build
  - target: crates/flate2
    constraint: ^1.0.15
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/futures
    constraint: ^0.3
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/getrandom
    constraint: ^0.4
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/ghash
    constraint: ^0.6.0
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/hex-literal
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/hmac
    constraint: ^0.13
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/inout
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/keccak
    constraint: ^0.2.0
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/log
    constraint: ^0.4.11
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/md5
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/ml-kem
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/module-lattice
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/num-bigint
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/p256
    constraint: ^0.14
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
    relationship: context
    scope: Package support for optional NIST curve features. Selection is feature- and operation-specific.
  - target: crates/p384
    constraint: ^0.14
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
    relationship: context
    scope: Package support for optional NIST curve features. Selection is feature- and operation-specific.
  - target: crates/p521
    constraint: ^0.14
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
    relationship: context
    scope: Package support for optional NIST curve features. Selection is feature- and operation-specific.
  - target: crates/pageant
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/pbkdf2
    constraint: ^0.13
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/pkcs1
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/pkcs5
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/pkcs8
    constraint: ^0.11
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/polyval
    constraint: ^0.7.1
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/rand
    constraint: ^0.10
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/rand
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: build
  - target: crates/rand_core
    constraint: ^0.10.0
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/ratatui
    constraint: ^0.30
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: build
  - target: crates/ring
    constraint: ^0.17.14
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/rsa
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/russh-cryptovec
    constraint: ^0.66.2
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/russh-sftp
    constraint: ^2.3.0
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: build
  - target: crates/russh-util
    constraint: ^0.66.0
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/salsa20
    constraint: ^0.11.0
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/scrypt
    constraint: ^0.12.0
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/sec1
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/sha1
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/sha2
    constraint: ^0.11
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/sha3
    constraint: ^0.12.0
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/shell-escape
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: build
  - target: crates/signature
    constraint: ^3
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/sntrup-kem
    constraint: =0.1.0-rc.0
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/spki
    constraint: ^0.8
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/ssh-encoding
    constraint: ^0.4.1
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/ssh-key
    constraint: ^0.7
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/subtle
    constraint: ^2.4
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/tempfile
    constraint: ^3.14.0
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: build
  - target: crates/termion
    constraint: ^4
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: build
  - target: crates/thiserror
    constraint: ^2.0.18
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^1.17.0
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/tokio
    constraint: ^1.17.0
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: build
  - target: crates/tokio
    constraint: ^1.17.0
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/tokio-fd
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: build
  - target: crates/tokio-stream
    constraint: ^0.1.3
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: build
  - target: crates/typenum
    constraint: ^1.17
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/universal-hash
    constraint: ^0.6.1
    usage: possible
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1.7
    usage: runtime
    source: https://index.crates.io/ru/ss/russh
    basis: declared
    phase: runtime
  - target: standard/x25519
    constraint: Standalone classical SSH key exchange under fallback or feature-specific configurations.
    usage: possible
    basis: declared
    relationship: fallback
    scope: Standalone classical SSH key exchange under fallback or feature-specific configurations.
    source: https://raw.githubusercontent.com/Eugeny/russh/main/russh/src/kex/mod.rs
---

Russh 0.54.6 puts mlkem768x25519-sha256 first in its default SSH key exchange list. Its host key preferences remain classical.
