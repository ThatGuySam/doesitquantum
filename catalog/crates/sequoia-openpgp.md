---
schema_version: 3
description: OpenPGP data types and associated machinery.
description_source: https://crates.io/api/v1/crates/sequoia-openpgp
latest_known_version: 2.6.0
latest_known_version_source: https://index.crates.io/se/qu/sequoia-openpgp
latest_known_version_checked: 2026-12-09
status_changed: 2026-12-03
applicability:
  value: applicable
  reason_code: direct
  reason: The product has documented network or public-key operations.
aliases: []
registry: crates/sequoia-openpgp
id: "sequoia-openpgp"
name: "sequoia-openpgp"
kind: "package"
ecosystem: "crates"
vendor: "Project maintainers"
parent: null
uses_public_key_crypto: "yes"
key_exchange:
  requires:
    - api-call
  status: "pq-opt-in"
  since_version: "2.4.0"
  algorithm: "ML-KEM with X25519 or X448"
  note: "Use OpenSSL or the experimental RustCrypto backend and choose an RFC 9980 recipient. A PQ prerelease shipped as 2.2.0-pqc.1."
  sources:
    - url: "https://docs.rs/crate/sequoia-openpgp/2.4.0/source/NEWS"
      title: "docs.rs · Sequoia OpenPGP 2.4.0 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "Key6::generate_mlkem768_x25519"
    - url: "https://docs.rs/crate/sequoia-openpgp/2.2.0-pqc.1/source/NEWS"
      title: "docs.rs · NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA, SLH-DSA, and ML-KEM."
signatures:
  status: "pq-opt-in"
  requires: [api-call]
  since_version: "2.4.0"
  algorithm: "ML-DSA hybrids and SLH-DSA"
  note: "Choose a compatible backend and an RFC 9580 certificate profile. Sequoia 2.4.0 exposes separate calls for composite ML-DSA and SLH-DSA signing keys. The earlier 2.2.0-pqc.1 release was a prerelease."
  sources:
    - url: "https://docs.rs/crate/sequoia-openpgp/2.4.0/source/NEWS"
      title: "docs.rs · Sequoia OpenPGP 2.4.0 release notes"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA, SLH-DSA, and ML-KEM."
    - url: "https://docs.rs/crate/sequoia-openpgp/2.2.0-pqc.1/source/NEWS"
      title: "docs.rs · NEWS"
      published: null
      accessed: "2026-12-03"
      quote: "ML-DSA, SLH-DSA, and ML-KEM."
    - url: "https://gitlab.com/sequoia-pgp/sequoia/-/raw/1c9458c45b802bc21f6c7cb357128d6e3d4f49ec/openpgp/src/cert/builder.rs"
      title: "Sequoia OpenPGP 2.4.0 certificate builder example"
      published: null
      accessed: "2026-12-29"
      quote: ".set_profile(Profile::RFC9580)?\n///     .set_cipher_suite(CipherSuite::MLDSA65_Ed25519)"
    - url: "https://gitlab.com/sequoia-pgp/sequoia/-/raw/1c9458c45b802bc21f6c7cb357128d6e3d4f49ec/openpgp/src/packet/key/v6.rs"
      title: "Sequoia OpenPGP 2.4.0 SLH-DSA key example"
      published: null
      accessed: "2026-12-29"
      quote: "Key6::generate_slhdsa128s()"
    - url: "https://gitlab.com/sequoia-pgp/sequoia/-/raw/1c9458c45b802bc21f6c7cb357128d6e3d4f49ec/openpgp/NEWS"
      title: "Sequoia OpenPGP 2.4.0 RFC 9980 backend support"
      published: null
      accessed: "2026-12-29"
      quote: "Post-quantum algorithms are supported by\n     the OpenSSL, and Rust Crypto crypto backends."
summary: "Sequoia OpenPGP 2.4.0 lets callers choose hybrid ML-KEM recipients for encryption and composite ML-DSA or SLH-DSA keys for signing."
last_verified: "2026-12-03"
confidence: "primary"
headline_scope: file-encryption
scope_sources:
  - url: https://docs.rs/crate/sequoia-openpgp/2.4.0/source/NEWS
    title: docs.rs · Sequoia OpenPGP 2.4.0 release notes
    published: null
    accessed: '2026-12-03'
    quote: Key6::generate_mlkem768_x25519
    id: key-exchange-1
  - url: https://docs.rs/crate/sequoia-openpgp/2.2.0-pqc.1/source/NEWS
    title: docs.rs · NEWS
    published: null
    accessed: '2026-12-03'
    quote: ML-DSA, SLH-DSA, and ML-KEM.
    id: key-exchange-2
  - url: https://docs.rs/crate/sequoia-openpgp/2.4.0/source/NEWS
    title: docs.rs · Sequoia OpenPGP 2.4.0 release notes
    published: null
    accessed: '2026-12-03'
    quote: ML-DSA, SLH-DSA, and ML-KEM.
    id: signatures-1
  - url: https://docs.rs/crate/sequoia-openpgp/2.2.0-pqc.1/source/NEWS
    title: docs.rs · NEWS
    published: null
    accessed: '2026-12-03'
    quote: ML-DSA, SLH-DSA, and ML-KEM.
    id: signatures-2
  - id: registry-1
    url: https://index.crates.io/se/qu/sequoia-openpgp
    title: sequoia-openpgp 2.5.1 registry dependency declaration
    quote: '"name":"ml-kem","req":"^0.3.2"'
    published: null
    accessed: '2026-12-03'
  - id: registry-2
    url: https://index.crates.io/se/qu/sequoia-openpgp
    title: sequoia-openpgp 2.5.1 registry dependency declaration
    quote: '"name":"ml-dsa","req":"^0.1.1"'
    published: null
    accessed: '2026-12-03'
  - id: registry-3
    url: https://index.crates.io/se/qu/sequoia-openpgp
    title: sequoia-openpgp 2.5.1 registry dependency declaration
    quote: '"name":"slh-dsa","req":"^0.0.3"'
    published: null
    accessed: '2026-12-03'
  - id: "signatures-setup"
    url: "https://gitlab.com/sequoia-pgp/sequoia/-/raw/1c9458c45b802bc21f6c7cb357128d6e3d4f49ec/openpgp/src/cert/builder.rs"
    title: "Sequoia OpenPGP 2.4.0 certificate builder example"
    published: null
    accessed: "2026-12-29"
    quote: ".set_profile(Profile::RFC9580)?\n///     .set_cipher_suite(CipherSuite::MLDSA65_Ed25519)"
  - id: "signatures-setup-2"
    url: "https://gitlab.com/sequoia-pgp/sequoia/-/raw/1c9458c45b802bc21f6c7cb357128d6e3d4f49ec/openpgp/src/packet/key/v6.rs"
    title: "Sequoia OpenPGP 2.4.0 SLH-DSA key example"
    published: null
    accessed: "2026-12-29"
    quote: "Key6::generate_slhdsa128s()"
  - id: "signatures-setup-3"
    url: "https://gitlab.com/sequoia-pgp/sequoia/-/raw/1c9458c45b802bc21f6c7cb357128d6e3d4f49ec/openpgp/NEWS"
    title: "Sequoia OpenPGP 2.4.0 RFC 9980 backend support"
    published: null
    accessed: "2026-12-29"
    quote: "Post-quantum algorithms are supported by\n     the OpenSSL, and Rust Crypto crypto backends."
scopes:
  - id: file-encryption
    label: Sequoia OpenPGP file encryption and signatures
    operation: file-encryption
    plane: at-rest
    applies_when: The application selects a supported OpenPGP recipient or signing key with the OpenSSL or experimental RustCrypto backend.
    roles:
      - local
    role_coverage: complete
    role_source_refs:
      - key-exchange-1
      - key-exchange-2
      - signatures-1
      - signatures-2
      - registry-1
      - registry-2
      - registry-3
    claims:
      - role: local
        capability: key_exchange
        status: pq-opt-in
        note: Use OpenSSL or the experimental RustCrypto backend and choose an RFC 9980 recipient. A PQ prerelease shipped as 2.2.0-pqc.1.
        basis: primary
        since_version: 2.4.0
        algorithm: ML-KEM with X25519 or X448
        source_refs:
          - key-exchange-1
          - key-exchange-2
      - role: local
        capability: signatures
        status: pq-opt-in
        note: "Choose a compatible backend and an RFC 9580 certificate profile. Sequoia 2.4.0 exposes separate calls for composite ML-DSA and SLH-DSA signing keys. The earlier 2.2.0-pqc.1 release was a prerelease."
        basis: primary
        since_version: 2.4.0
        algorithm: ML-DSA hybrids and SLH-DSA
        source_refs:
          - signatures-1
          - signatures-2
          - signatures-setup
          - signatures-setup-2
          - signatures-setup-3
    dependency_review:
      key_exchange: partial
      signatures: partial
    requirements:
      - id: requirement-1
        role: local
        capability: key_exchange
        group: ml-kem
        target: crates/ml-kem
        version_constraint: ^0.3.2 (optional)
        applies_when: The build enables the optional ml-kem crate for an OpenPGP recipient that combines ML-KEM with X25519 or X448.
        feature: Optional ML-KEM primitive
        source_refs:
          - registry-1
        selection: eligible
        evaluation:
          status: unresolved
          note: The 2.5.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-2
        role: local
        capability: signatures
        group: ml-dsa
        target: crates/ml-dsa
        version_constraint: ^0.1.1 (optional)
        applies_when: The build enables the optional ml-dsa crate for a composite OpenPGP signature.
        feature: Optional ML-DSA primitive
        source_refs:
          - registry-2
        selection: eligible
        evaluation:
          status: unresolved
          note: The 2.5.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
      - id: requirement-3
        role: local
        capability: signatures
        group: slh-dsa
        target: crates/slh-dsa
        version_constraint: ^0.0.3 (optional)
        applies_when: The build enables the optional slh-dsa crate for an OpenPGP signature.
        feature: Optional SLH-DSA primitive
        source_refs:
          - registry-3
        selection: eligible
        evaluation:
          status: unresolved
          note: The 2.5.1 registry record declares this package. Check the installed version and selected configuration for the named operation.
dependencies:
  - target: crates/aes
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/aes-gcm
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/anyhow
    constraint: ^1.0.18
    usage: runtime
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/argon2
    constraint: ">=0.5, <0.7"
    usage: runtime
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/base64
    constraint: ">=0.21, <0.23"
    usage: runtime
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/block-padding
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/blowfish
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/botan
    constraint: ">=0.10.6, <0.12"
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/buffered-reader
    constraint: ^1.3.0
    usage: runtime
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/bzip2
    constraint: ">=0.4, <0.7"
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/camellia
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/cast5
    constraint: ^0.11
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/cbc
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/cfb-mode
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/cipher
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/criterion
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: build
  - target: crates/ctor
    constraint: ^1
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/cx448
    constraint: ^0.1.1
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/des
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/digest
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/dsa
    constraint: ^0.6
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/dyn-clone
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/eax
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/ecb
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/ecdsa
    constraint: ^0.16
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/ed25519-dalek
    constraint: ^3
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/flate2
    constraint: ^1.0.1
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/getrandom
    constraint: ^0.2
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/getrandom
    constraint: ^0.4
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/hkdf
    constraint: ^0.12
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/idea
    constraint: ^0.5
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/idna
    constraint: ">=1.0.3, <2"
    usage: runtime
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/jiff
    constraint: ^1.0.1
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/lalrpop
    constraint: ">=0.20, <0.24"
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: build
  - target: crates/lalrpop-util
    constraint: ">=0.20, <0.24"
    usage: runtime
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/libc
    constraint: ^0.2.66
    usage: runtime
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/md-5
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/memsec
    constraint: ">=0.5, <0.8"
    usage: runtime
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/ml-dsa
    constraint: ^0.1.1
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/ml-kem
    constraint: ^0.3.2
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/nettle
    constraint: ^7.3
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/num-bigint-dig
    constraint: ^0.8
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/num-integer
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/ocb3
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/openssl-sys
    constraint: ^0.9
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/ossl
    constraint: ^1.5.3
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/p256
    constraint: ^0.13
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/p384
    constraint: ^0.13
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/p521
    constraint: ^0.13
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/quickcheck
    constraint: ^1
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: build
  - target: crates/rand
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: both
  - target: crates/regex
    constraint: ^1
    usage: runtime
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/regex-syntax
    constraint: ^0.8
    usage: runtime
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/ripemd
    constraint: ^0.1
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/rpassword
    constraint: ^7.0
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: build
  - target: crates/rsa
    constraint: ^0.9.0
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/sha1collisiondetection
    constraint: ^0.3.1
    usage: runtime
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/sha2
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/sha3
    constraint: ^0.10
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/slh-dsa
    constraint: ^0.0.3
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/thiserror
    constraint: ">=1, <3"
    usage: runtime
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/twofish
    constraint: ^0.7
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/typenum
    constraint: ^1.12.0
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/wasm-bindgen-test-alias
    constraint: ^0.3
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: build
  - target: crates/win-crypto-ng
    constraint: ^0.5.1
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/winapi
    constraint: ^0.3.8
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/x25519-dalek
    constraint: ^3
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/xxhash-rust
    constraint: ^0.8
    usage: runtime
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
  - target: crates/zeroize
    constraint: ^1
    usage: possible
    source: https://index.crates.io/se/qu/sequoia-openpgp
    basis: declared
    phase: runtime
---

Sequoia OpenPGP 2.4.0 lets callers choose hybrid ML-KEM recipients for encryption and composite ML-DSA or SLH-DSA keys for signing.
